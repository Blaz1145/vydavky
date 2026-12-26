import type { OnInit } from '@angular/core';
import { Component, computed, inject } from '@angular/core';
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonProgressBar,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import type { Category, Expense } from '../models/expense';
import { CATEGORIES, CATEGORY_LABELS } from '../models/expense';
import { ExpenseService } from '../services/expense.service';
import { todayIso } from '../utils/date';

interface CategorySummary {
  /**Jeden riadok v rozdeleni podla kategorii */
  category: Category;
  label: string;
  total: number; /**Totalna suma */
  share: number; /**Velkost podielu */
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonProgressBar,
    IonSpinner,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab1Page implements OnInit {
  private readonly expenseService = inject(ExpenseService);
  private readonly currentMonth = todayIso().slice(0, 7); /**Rozdelenie vydavku do mesiaca */

  readonly initialized = this.expenseService.initialized;

  readonly monthExpenses = computed(() =>
    /**Vyberie vydavky z len z tohoto mesiaca */
    this.expenseService.expenses().filter((expense) => expense.date.startsWith(this.currentMonth)),
  );

  readonly monthTotal = computed(() => sumAmounts(this.monthExpenses())); /**Sucet vydavkov za mesiac */

  readonly byCategory = computed<CategorySummary[]>(() => {
    const total = this.monthTotal();

    return CATEGORIES.map((category) => {
      /**Prejde vsetkych 6 kategorii a z kazdej vytvori objekt CategirySummary */
      const categoryTotal = sumAmounts(this.monthExpenses().filter((expense) => expense.category === category));

      return {
        category,
        label: CATEGORY_LABELS[category],
        total: categoryTotal,
        share: total > 0 ? categoryTotal / total : 0,
      };
    })
      .filter((summary) => summary.total > 0)
      .sort((a, b) => b.total - a.total);
  });

  async ngOnInit(): Promise<void> {
    /**Spusti nacitanie z uloziska */
    await this.expenseService.initialize();
  }
}

function sumAmounts(expenses: Expense[]): number {
  /**Spocitava pole (total + exoense.amout) */
  const sum = expenses.reduce((total, expense) => total + expense.amount, 0);
  return Math.round(sum * 100) / 100;
}
