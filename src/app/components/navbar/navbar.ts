import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
    selector:'app-navbar',
    imports:[RouterLink],
    template:`
      <div class=" bg-amber-200 w-full h-14 flex justify-between px-10 py-3">
      <h1 class=" font-extrabold">Angular</h1>
      <ul class=" flex font-bold gap-9 text-black">
        <li><a routerLink="/">Home</a></li>
        <li><a routerLink="/login">Login</a></li>
      </ul>
    `
})
export class Navbar{};