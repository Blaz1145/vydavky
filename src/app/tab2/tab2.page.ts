import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonTitle, IonToolbar } from '@ionic/angular';

import { ExpenseFormComponent } from '../components/expense-form/expense-form.component';
import type { Expense } from '../models/expense';
import { CATEGORY_LABELS } from '../models/expense';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    DatePipe,
    ExpenseFormComponent,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonNote,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab2Page {
  readonly labels = CATEGORY_LABELS;

  expenses: Expense[] = [];

  onSaved(expense: Expense): void {
    this.expenses.unshift(expense);
  }
}
