import test, { expect } from "@playwright/test";
import { LoginPage } from "../Pages/loginPage";
import data from "../utilities/userCredentials.json"
import { productDetailsPage } from "../Pages/productDetailsPage";

test.beforeEach("precondition", async({page})=>
{
console.log("Execute this before each test case");    
await page.goto("https://www.demoblaze.com/index.html"); 
});

test("add to cart", async({page})=>
{
 
  const LPobje=new LoginPage(page)
  await LPobje.doLogin(data.users[0].username,data.users[0].password)

  page.on('dialog', async doThis=>
  {

   doThis.accept();

  }
  )

  const cartObj=new productDetailsPage(page);
  await cartObj.addToCart();
   
  await expect(page.locator('//td[text()="Samsung galaxy s6"]').first()).toBeVisible();
  console.log("product added successfully");
    
});