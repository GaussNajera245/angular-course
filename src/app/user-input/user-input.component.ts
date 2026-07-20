import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import calculateInvestmentResults from '../../investment-results';
import { AnnualDataType } from '../../investment-results';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  calculate = output<AnnualDataType>()

  initialInvestment = signal(1000);
  duration = signal(10);
  expectedReturn = signal(5);
  annualInvestment = signal(0);

  submit_calc(){
    const {initialInvestment, duration, expectedReturn, annualInvestment} = this;

    const annualData = calculateInvestmentResults(
      initialInvestment(), duration(), expectedReturn(), annualInvestment()
    );

    this.calculate.emit(annualData);

    //RESET
    initialInvestment.set(1000);
    duration.set(10);
    expectedReturn.set(5);
    annualInvestment.set(0);
  }
}
