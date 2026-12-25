export type Category = 'food' | 'transport' | 'housing' | 'fun' | 'health' | 'other'; /* Union pre vyber typu vydavku */

export interface Expense {
  /* Tvar jedneho vydavku */
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
}

export const CATEGORIES: Category[] = ['food', 'transport', 'housing', 'fun', 'health', 'other'];

export const CATEGORY_LABELS: Record<Category, string> = {
  /* Slovnik prekladu */
  food: 'Jedlo',
  transport: 'Doprava',
  housing: 'Bývanie',
  fun: 'Zábava',
  health: 'Zdravie',
  other: 'Ostatné',
};
