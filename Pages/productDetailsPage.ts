import { Locator } from "@playwright/test";

export class productDetailsPage{

     page:Page;
     productName:Locator;
     cartButton:Locator;
     cartOption:Locator;

     constructor(page:Page)
     {

      this.page=page;
      this.productName=this.page.locator('//a[text()="Samsung galaxy s6"]');
      this.cartButton=this.page.locator('//a[text()="Add to cart"]');
      this.cartOption=this.page.locator('//a[text()="Cart"]');

     }

     async addToCart()
     {
      await this.productName.click();
      await this.cartButton.click();
      await this.cartOption.click();
     }

}