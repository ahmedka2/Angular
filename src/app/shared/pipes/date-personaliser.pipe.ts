import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'datePersonaliser'
})
export class DatePersonaliserPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
