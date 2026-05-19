import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dots',
})
export class DotsPipe implements PipeTransform {
  transform(value: string, limit: number = 3): string {
    if (value.length > limit) {
      return value.slice(0, limit) + '...';
    }
    return value;
  }
}
