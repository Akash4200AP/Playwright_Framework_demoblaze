import { expect, Locator, LocatorScreenshotOptions } from "@playwright/test";

export class cartDetailsPage
{

     page:Page;
     allAddedProduct:Locator;
     deleteOption:Locator;
     placeOrderButton:Locator;
     amount:Locator;
     Myname:Locator;
     country:Locator;
     city:Locator;
     creditCard:Locator;
     month:Locator;
     year:Locator;
     purchaseBtn:Locator;



    constructor(page:Page)
    {
        this.page=page;
        this.allAddedProduct=page.locator('//tbody[@id="tbodyid"]/tr');
        this.deleteOption=page.locator('//tbody/tr[@class="success"]//td[4]/a');
        this.placeOrderButton=page.locator('//button[text()="Place Order"]');
        this.amount=page.locator('//h3[@id="totalp"]');
        this.Myname=page.locator('//input[@id="name"]');
        this.country=page.locator('//input[@id="country"]');
        this.city=page.locator('//input[@id="city"]');
        this.creditCard=page.locator('//input[@id="card"]');
        this.month=page.locator('//input[@id="month"]')
        this.year=page.locator('//input[@id="year"]');
        this.purchaseBtn=page.locator('//button[text()="Purchase"]');

    }

   async deleteItem()
    {
    
     await this.allAddedProduct.first().waitFor();
     
     while(await this.allAddedProduct.count() > 0)
     {
 
        await this.deleteOption.first().click();
        await this.page.waitForTimeout(1000);
     }

    }
    
    async placeOrder(mName: string,
        country: string,
        city: string,
        creditCard: string,
        month: string,
        year: string)
    {
        await this.placeOrderButton.click();
         
         await this.Myname.fill(mName);
         await this.country.fill(country);
         await this.city.fill(city);
         await this.creditCard.fill(creditCard);
         await this.month.fill(month);
         await this.year.fill(year);
       

        await this.purchaseBtn.click();

        
    }


}