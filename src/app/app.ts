import { Component, signal } from '@angular/core';
import { Product } from "./product/product";
// import { Lifecycle } from './lifecycle/lifecycle';

@Component({
  selector: 'app-root',
  imports: [Product],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  /*
  n = signal(0);
  obj = signal({ val: 0 });

  randNum(to: number) {
    const x = Math.floor(Math.random() * to);

    this.n.set(x);
  }

  randObj(to: number) {
    const x = Math.floor(Math.random() * to);

    this.obj.update((old) => {
      return { ...old, val: x };
    });
    // this.obj.update((old) => ({ ...old, val: x }));
  }
    */


}
