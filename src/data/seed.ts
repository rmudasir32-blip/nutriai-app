import { Achievement, GroceryItem, Notification } from '../types';

export const SEED_GROCERY: GroceryItem[] = [
  { id: 'g1', name: 'Avocado', category: 'fruits', checked: false },
  { id: 'g2', name: 'Spinach', category: 'fruits', checked: false },
  { id: 'g3', name: 'Blueberries', category: 'fruits', checked: false },
  { id: 'g4', name: 'Banana', category: 'fruits', checked: false },
  { id: 'g5', name: 'Tomato', category: 'fruits', checked: false },
  { id: 'g6', name: 'Chicken Breast', category: 'proteins', checked: true },
  { id: 'g7', name: 'Eggs', category: 'proteins', checked: true },
  { id: 'g8', name: 'Greek Yogurt', category: 'dairy', checked: true },
];

export const SEED_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Time to drink water', time: 'Now', icon: '💧', read: false, group: 'today' },
  { id: 'n2', title: 'Lunch reminder', time: '12:00 PM', icon: '🍽️', read: false, group: 'today' },
  { id: 'n3', title: 'Daily summary ready', time: '9:00 PM', icon: '📊', read: false, group: 'today' },
  { id: 'n4', title: 'Great job!', desc: 'You hit your protein goal', time: '9:00 PM', icon: '🎉', read: true, group: 'yesterday' },
  { id: 'n5', title: 'Weekly progress', desc: 'Check your progress', time: '8:00 PM', icon: '📈', read: true, group: 'yesterday' },
];

export const SEED_ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', title: 'Goal Hit', icon: '🥇', unlocked: true, desc: 'You reached your daily goal' },
  { id: 'a2', title: '7 Days', icon: '🔥', unlocked: true, desc: '7-day streak' },
  { id: 'a3', title: 'Water Drinker', icon: '💧', unlocked: true, desc: 'Hit water goal 5 days' },
  { id: 'a4', title: 'Protein Warrior', icon: '💪', unlocked: true, desc: 'Hit protein goal 5 days' },
  { id: 'a5', title: 'Master', icon: '👑', unlocked: false, desc: 'Reach 30-day streak' },
  { id: 'a6', title: 'Early Bird', icon: '🌅', unlocked: false, desc: 'Log breakfast 7 days in a row' },
  { id: 'a7', title: 'Healthy Heart', icon: '❤️', unlocked: false, desc: 'Stay under fat goal 14 days' },
  { id: 'a8', title: 'Veggie Fan', icon: '🥦', unlocked: false, desc: 'Eat 5+ veggies a day' },
];

export const COACH_STARTERS = [
  'What can I eat for high protein breakfast?',
  'Suggest a low-carb dinner',
  'How many calories should I eat to lose weight?',
  'Give me a quick post-workout snack',
];

export const COACH_REPLIES: Record<string, { text: string; suggestions?: { title: string; desc: string }[] }> = {
  default: {
    text: "Here are some ideas tailored to your goal. Tap one to add it to your plan.",
    suggestions: [
      { title: 'Greek Yogurt Bowl', desc: 'High protein, filling and easy to make.' },
      { title: 'Egg & Avocado Toast', desc: 'Healthy fats + protein keeps you full longer.' },
      { title: 'Protein Smoothie', desc: 'Quick, delicious and perfect on-the-go.' },
    ],
  },
};
