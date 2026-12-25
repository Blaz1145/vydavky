import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular';

import type { Category, Expense } from '../../models/expense';
import { CATEGORIES, CATEGORY_LABELS } from '../../models/expense';

@Component({
  selector: 'app-expense-form',
  templateUrl: './expense-form.component.html',
  styleUrls: ['./expense-form.component.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonInput,
    IonSelect,
    IonSelectOption,
  ],
})
export class ExpenseFormComponent {
  readonly saved = output<Expense>(); /* Vystup komponenty ktora posiela udalost rodicovi */

  readonly categories = CATEGORIES;
  readonly labels = CATEGORY_LABELS;

  title = '';
  amount: number | null = null;
  category: Category = 'food';
  date = todayIso();

  isValid(): boolean {
    return this.title.trim() !== '' && Number(this.amount) > 0 && this.date !== '';
  }

  save(): void {
    if (!this.isValid()) {
      return;
    }

    this.saved.emit({
      /* Vytvori novy objekt vydavku */
      id: crypto.randomUUID(),
      title: this.title.trim(),
      amount: Math.round(Number(this.amount) * 100) / 100,
      category: this.category,
      date: this.date,
    });

    this.title = '';
    this.amount = null;
  }
}

function todayIso(): string {
  /*funkcia pre datum a cas */
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}
