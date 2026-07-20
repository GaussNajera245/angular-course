import { Component, signal } from '@angular/core';

import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  initialInvestment = signal(1000);
  duration = signal(10);
  expectedReturn = signal(5);
  annualInvestment = signal(0);

  constructor(private investmentService: InvestmentService){}

  onSubmit(){
    const {initialInvestment, duration, expectedReturn, annualInvestment} = this;

    this.investmentService.calculateInvestmentResults(
      initialInvestment(), duration(), expectedReturn(), annualInvestment()
    );

    //RESET
    initialInvestment.set(1000);
    duration.set(10);
    expectedReturn.set(5);
    annualInvestment.set(0);
  }
}
