import { Component, signal } from '@angular/core';

import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './user-input/user-input.component';
import { InvestmentResultsComponent } from './investment-results/investment-results.component';
import { AnnualDataType } from '../investment-results';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [HeaderComponent, InvestmentResultsComponent, UserInputComponent]
})
export class AppComponent {
  investmentResult = signal<AnnualDataType>(undefined);

  onInvestmentArrived(annualData: AnnualDataType) {
    this.investmentResult.set(annualData);
  }
}
