import test, { expect } from "@playwright/test";
import { LoginPage } from "../Pages/loginPage";
import data from "../testData/userCredentials.json"
import { cartPage } from "../Pages/cartPage";
import { CartDetailsPage } from "../Pages/CartDetailsPage";

test.beforeEach("precondition", async({page})=>
{
console.log("Execute this before each test case");    
await page.goto("https://www.demoblaze.com/index.html"); 
});

test("CartDetails page Test case", async({page})=>
{
const LPobje=new LoginPage(page)
await LPobje.doLogin(data.users[0].username,data.users[0].password);
const cartObj=new cartPage(page);
await cartObj.addToCart();

const cartDetailsObj=new CartDetailsPage(page)
await cartDetailsObj.deleteItem();
await expect(cartDetailsObj.allAddedProduct).toHaveCount(0);

}
);

test("place order test case", async({page})=>
{
const LPobje=new LoginPage(page)
await LPobje.doLogin(data.users[0].username,data.users[0].password);

page.on('dialog', async doThis=>
  {

   doThis.accept();

  }
  )
const cartObj=new cartPage(page);
await cartObj.addToCart();

const cartDetailsObj=new CartDetailsPage(page);

await cartDetailsObj.placeOrder(data.placeOrderInfo.name,
        data.placeOrderInfo.country,
        data.placeOrderInfo.city,
        data.placeOrderInfo.creditcard,
        data.placeOrderInfo.month,
        data.placeOrderInfo.year);

//await expect(cartDetailsObj.purchaseBtn).toBeVisible();

await cartDetailsObj.purchaseBtn.click();

await expect(page.locator('//h2[text()="Thank you for your purchase!"]')).toHaveText("Thank you for your purchase!");

}
);
