import { Component } from '@angular/core';
import { Navbar } from "../components/navbar/navbar";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, RouterOutlet], 
  template: `
    <app-navbar></app-navbar>
    <div class="p-5">
      <router-outlet></router-outlet>   
    </div>
  `
})
export class AppComponent {}
