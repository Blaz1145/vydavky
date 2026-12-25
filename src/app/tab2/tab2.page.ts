import { DatePipe } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { ExpenseFormComponent } from '../components/expense-form/expense-form.component';
import type { Expense } from '../models/expense';
import { CATEGORY_LABELS } from '../models/expense';
import { ExpenseService } from '../services/expense.service';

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
    IonSpinner,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab2Page implements OnInit {
  private readonly expenseService = inject(ExpenseService); /* Vyziada od Angular instaciu Sluzby*/

  /*
    Zmizlo expenses: Expense[] = [] pretoze data uz posielame do sluzby
  */
  readonly expenses = this.expenseService.expenses;
  readonly initialized = this.expenseService.initialized;
  readonly labels = CATEGORY_LABELS;

  async ngOnInit(): Promise<void> {
    await this.expenseService.initialize();
  }

  async onSaved(expense: Expense): Promise<void> {
    await this.expenseService.add(expense); /* Odozvdanie sluzbe */
  }
}
