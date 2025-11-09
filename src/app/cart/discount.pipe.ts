import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount'
})
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercent: number): number {
    const discountedPrice = price - (price * (discountPercent / 100));
    return discountedPrice;
  }
}
