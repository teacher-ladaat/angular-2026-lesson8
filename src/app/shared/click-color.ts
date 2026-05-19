import { Directive, ElementRef, HostBinding, HostListener, inject, input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[clickme]',
})
export class ClickColor implements OnInit {
  bgColor = input('yellow', {alias:'clickme'});

  // האלמנט שאליו חיברנו את הדיירקטיב
  #elemRef = inject(ElementRef);

  // DOM-כלי עזר לשינוי ה
  #renderer = inject(Renderer2);

  ngOnInit(): void {
    // this.#elemRef.nativeElement.style.background = 'yellow';
    this.#renderer.setStyle(this.#elemRef.nativeElement, 'background', this.bgColor());
  }

  // קישור לתכונה של אלמנט
  @HostBinding('style.border')
  myBorder = '1px solid blue'


  // האזנה לאירוע
  @HostListener('click')
  onClick() {
    this.#renderer.setStyle(this.#elemRef.nativeElement, 'color', 'red');
  }
  
  @HostListener('contextmenu', ['$event'])
  onMenuClick(ev: Event) {
    ev.preventDefault();
  }
}
