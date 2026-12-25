import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

import type { Expense } from '../models/expense';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private readonly storageKey = 'expenses';
  private readonly expensesState = signal<Expense[]>([]);
  private readonly initializedState = signal(false);
  private initializationPromise: Promise<void> | null = null;

  readonly expenses = this.expensesState.asReadonly();
  readonly initialized = this.initializedState.asReadonly();

  initialize(): Promise<void> {
    this.initializationPromise ??= this.load();
    return this.initializationPromise;
  }

  async add(expense: Expense): Promise<void> {
    /* Upravene pole posiela na dalej */
    await this.initialize();
    this.expensesState.update((expenses) => [
      expense,
      ...expenses,
    ]); /* Vytvori nove pole, stare data da nakoniec, nove na zaciatot */
    await this.persist();
  }

  private async load(): Promise<void> {
    /* Pri zapnuti aplikacie vrati ulozene data z disku */
    try {
      const { value } = await Preferences.get({ key: this.storageKey }); /* Zoberie data z disku */

      if (value === null) {
        this.expensesState.set([]);
        return;
      }

      const parsed: unknown = JSON.parse(value); /* zmeni JSON string spat na objekty */

      if (!Array.isArray(parsed)) {
        throw new Error('Uložené výdavky nemajú formát poľa.');
      }

      this.expensesState.set(parsed as Expense[]);
    } catch (error) {
      console.error('Výdavky sa nepodarilo načítať.', error);
      this.expensesState.set([]);
    } finally {
      this.initializedState.set(true);
    }
  }

  private async persist(): Promise<void> {
    /* Odovzda data Preferences.set() ktora ulozi JSON string do pamate */
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(this.expensesState()) /* konverzia dat na JSON string */,
    });
  }
}
