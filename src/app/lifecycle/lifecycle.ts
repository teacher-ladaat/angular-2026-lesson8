import { Component, input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  template:`<div>{{num()}}</div>`,
  styleUrl: './lifecycle.scss',
})
export class Lifecycle implements OnInit, OnDestroy, OnChanges {
  num = input.required<number>();
  data = input<object>();

  constructor() {
    // console.log(this.num()); // שגיאת קומפילציה
    // לא מכיר אינפוטים בתוך הבנאי
    console.log('constructor', this.data());
  }

  ngOnInit(): void {
    // משתמש לקריאות שרת
    // ולהרשמה לאירועים
    console.log('ngOnInit', this.num());    
  }

  ngOnDestroy(): void {
    // משמש להסרת הרשמה
    console.log('ngOnDestroy', this.num());
  }

  ngOnChanges(changes: SimpleChanges): void {
    // לבדיקות תקינות על אינפוטים
    console.log('ngOnChanges', changes, this.num());
  }
}
