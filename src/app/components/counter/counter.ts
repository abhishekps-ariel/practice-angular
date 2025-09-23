import { Component,signal } from "@angular/core";

@Component({
    selector:'app-counter',
    template:`
    <div>
        <h1>hello this is the counter and {{name()}}</h1>
        <p>Count: {{count()}}</p>
        <button (click)="Increment()">+</button>
        <button (click)="Decrement()">-</button>
    </div>
    `
})

export class Counter{
    name= signal('My name is Abhishek');

    count=signal(0);

    Increment=()=>{this.count.update(val=>val+1)};
    Decrement=()=>{this.count.update(val=>( val>0 ? val-1 : 0))};
    Reset=()=>{this.count.set(0)};
    
};