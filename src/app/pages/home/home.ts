import { Component } from '@angular/core';
import { Counter } from '../../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Counter],
  template: `
    <p>
      home works!
    </p>
    <app-counter></app-counter>
  `,
  styles: ``
})
export class Home {

}
