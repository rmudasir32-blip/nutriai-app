import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { useAppStore } from '../store';
import { isSupabaseConfigured, supabase } from '../services/supabase';
import {
  deleteMeal,
  fetchChat,
  fetchGrocery,
  fetchMeals,
  fetchProfile,
  fetchWater,
  upsertChatMessage,
  upsertGrocery,
  upsertMeal,
  upsertProfile,
  upsertWater,
} from '../services/sync';

/**
 * Module-level guard — AccountScreen sets this to true while it is running
 * its own `finishAuthenticated()` upsert so that the `onAuthStateChange`
 * listener below does NOT race by hydrating stale default profile rows on
 * top of the user's freshly-entered onboarding data.
 */
let suppressAutoHydrate = false;
export function setSuppressAutoHydrate(v: boolean) {
  suppressAutoHydrate = v;
}

/**
 * Top-level hook: when a Supabase session exists, pull the user's data from
 * Supabase into the store on mount & app-resume, and mirror local writes back.
 * Safely no-ops when Supabase is not configured — the app continues to work
 * with AsyncStorage-only persistence.
 */
export function useSupabaseSync() {
  const userIdRef = useRef<string | null>(null);
  const hydratingRef = useRef(false);

  // -----------------------------------------------------------------
  // 1. Hydrate store from Supabase when user signs in / app opens
  // -----------------------------------------------------------------
  const hydrate = async (userId: string) => {
    if (hydratingRef.current) return;
    hydratingRef.current = true;
    try {
      const [profile, meals, water, chat, grocery] = await Promise.all([
        fetchProfile(userId),
        fetchMeals(userId),
        fetchWater(userId),
        fetchChat(userId),
        fetchGrocery(userId),
      ]);
      const store = useAppStore.getState();
      if (profile) {
        useAppStore.setState({ profile, hasOnboarded: true });
      }
      if (meals.length > 0) useAppStore.setState({ meals });
      if (water.length > 0) useAppStore.setState({ water });
      if (chat.length > 0) useAppStore.setState({ chat });
      if (grocery.length > 0) useAppStore.setState({ grocery });
      void store; // silence unused
    } catch (err) {
      console.warn('[sync] hydrate failed', err);
    } finally {
      hydratingRef.current = false;
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const bootstrap = async () => {
      const { data } = await supabase.auth.getSession();
      const uid = data.session?.user.id ?? null;
      userIdRef.current = uid;
      if (uid) await hydrate(uid);
    };
    bootstrap();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const uid = session?.user.id ?? null;
      userIdRef.current = uid;
      // Skip auto-hydrate while onboarding AccountScreen is doing its own
      // upsertProfile + setProfile — otherwise a freshly-created default row
      // (from the handle_new_user trigger) would overwrite the real onboarding
      // data in the store.
      if (uid && !suppressAutoHydrate) hydrate(uid);
    });

    const appSub = AppState.addEventListener('change', (s) => {
      if (s === 'active' && userIdRef.current && !suppressAutoHydrate) {
        hydrate(userIdRef.current);
      }
    });

    return () => {
      sub.subscription.unsubscribe();
      appSub.remove();
    };
  }, []);

  // -----------------------------------------------------------------
  // 2. Mirror store writes to Supabase (coarse-grained)
  // -----------------------------------------------------------------
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const unsub = useAppStore.subscribe((state, prev) => {
      const uid = userIdRef.current;
      if (!uid) return;

      // Profile changed
      if (state.profile && state.profile !== prev.profile) {
        upsertProfile(uid, state.profile).catch((e) =>
          console.warn('[sync] upsertProfile', e),
        );
      }
      // Meals added / updated / deleted
      if (state.meals !== prev.meals) {
        const prevById = new Map(prev.meals.map((m) => [m.id, m]));
        const currentIds = new Set(state.meals.map((m) => m.id));
        for (const m of state.meals) {
          const p = prevById.get(m.id);
          if (!p || p !== m) {
            upsertMeal(uid, m).catch((e) => console.warn('[sync] upsertMeal', e));
          }
        }
        for (const p of prev.meals) {
          if (!currentIds.has(p.id)) {
            deleteMeal(p.id).catch((e) => console.warn('[sync] deleteMeal', e));
          }
        }
      }
      // Water changed for today
      if (state.water !== prev.water) {
        const prevByDate = new Map(prev.water.map((w) => [w.date, w]));
        for (const w of state.water) {
          const p = prevByDate.get(w.date);
          if (!p || p.glasses !== w.glasses || p.goal !== w.goal) {
            upsertWater(uid, w).catch((e) => console.warn('[sync] upsertWater', e));
          }
        }
      }
      // Chat appended
      if (state.chat !== prev.chat && state.chat.length > prev.chat.length) {
        const newMsgs = state.chat.slice(prev.chat.length);
        for (const msg of newMsgs) {
          upsertChatMessage(uid, msg).catch((e) =>
            console.warn('[sync] upsertChatMessage', e),
          );
        }
      }
      // Grocery toggled
      if (state.grocery !== prev.grocery) {
        const prevById = new Map(prev.grocery.map((g) => [g.id, g]));
        for (const g of state.grocery) {
          const p = prevById.get(g.id);
          if (!p || p.checked !== g.checked || p.name !== g.name) {
            upsertGrocery(uid, g).catch((e) =>
              console.warn('[sync] upsertGrocery', e),
            );
          }
        }
      }
    });

    return () => unsub();
  }, []);
}
