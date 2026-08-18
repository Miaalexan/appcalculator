import { Component } from '@angular/core';
import { CalcButton } from './calculator';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  display= '0';
  private operand = '';
  private operator = '';
  constructor() {}

  buttons: CalcButton[] =[
    {
      label: 'x²', value: 'square', type: 'operator'
     },
     {
      label: '√', value: 'sqrt', type: 'operator'
     },
     {
      label: 'C', value: 'C', type: 'clear'
     },
     {
       label: '/', value: '/', type: 'operator'
      }, {
   label: '7', value: '7', type: 'number'
  },
  {
   label: '8', value: '8', type: 'number'
  },
  {
   label: '9', value: '9', type: 'number'
  },
  {
    label: '*', value: '*', type: 'operator'
   },
   {
    label: '4', value: '4', type: 'number'
   },
   {
    label: '5', value: '5', type: 'number'
   },
   {
    label: '6', value: '6', type: 'number'
   },
   {
     label: '-', value: '-', type: 'operator'
    },
    {
      label: '1', value: '1', type: 'number'
     },
     {
      label: '2', value: '2', type: 'number'
     },
     {
      label: '3', value: '3', type: 'number'
     },
     {
       label: '+', value: '+', type: 'operator'
      },{
        label: '=', value: '=', type: 'equals'
       },
      
];

  onPress(btn: CalcButton) {
    switch (btn.type) {
      case 'number':
        this.display = this.display === '0' ? btn.value : this.display + btn.value;
        break;
  
      case 'operator':
        if (btn.value === 'sqrt') {
          this.display = Math.sqrt(Number(this.display)).toString();
        } else if (btn.value === 'square') {
          this.display = Math.pow(Number(this.display), 2).toString();
        } else {
          this.operand = this.display;
          this.operator = btn.value;
          this.display = '0';
        }
        break;
  
      case 'clear':
        this.display = '0';
        this.operand = '';
        this.operator = '';
        break;
  
      case 'equals':
        this.equal();
        break;
    }
  }

  equal(){
    const a = parseFloat(this.operand);
    const b = parseFloat(this.display);
    let result = 0;
    switch(this.operator){
      case '+':
        result = a+b;
       break;
       case '/':
       if (b === 0) {
         this.display = 'Error';
         this.operand = '';
         this.operator = '';
        return;
  }
  result = a / b;
  break; 
       case '-':
        result = a-b;
       break;
       case '*':
        result = a*b;
       break;
      default:
        return;
    }

    this.display = result.toString();
    this.operand = '';
    this.operator = '';
  }
}
