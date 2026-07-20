import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import calculateInvestmentResults from '../../investment-results';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  @Output() calculate = new EventEmitter

  initialInvestment = 1000;
  duration = 10;
  expectedReturn = 5;
  annualInvestment = 0;

  submit_calc(){
    const {initialInvestment, duration, expectedReturn, annualInvestment} = this;

    const annualData = calculateInvestmentResults(initialInvestment, duration, expectedReturn, annualInvestment);

    this.calculate.emit(annualData);
  }
}
