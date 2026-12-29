import test, { expect } from "@playwright/test";
import { LoginPage } from "../Pages/loginPage";
import data from "../utilities/userCredentials.json"
import { productDetailsPage } from "../Pages/productDetailsPage";

/*
Class
Variable
Constructor://Initialise the value
Function
*/

test.beforeEach("precondition", async({page})=>
{
console.log("Execute this before each test case");    
await page.goto("https://www.demoblaze.com/index.html"); 
});

test.afterEach("screenshot on test failure", async({page},testInfo) =>
{
    if(testInfo.status==="failed")
    {
        await page.screenshot
    (
      {
        path:`Screenshot/${testInfo.title}.png`, //backticks:template literal || ${}:string interpolation
        fullPage:true
      })
    }  
})

test("login test case",async({page})=>{

    //Open url || Now below is common pre-conditon that needs to be execute before each test but 
    //writing same line in each TC is not a good way to keep redundancy so cut this line and add in hook: beforeEach()
   
     // await page.goto("https://www.demoblaze.com/index.html"); 
    
    const loginObj=new LoginPage(page);

    //call function and send data to the function 
    //But in below statement there is one flaws that if we want to test with multiple user then?
    //write same line again is not the way so we have to take data from external file and i.e Json
   // await loginObj.doLogin("bipin12345","Password_12345"); this is not a good way instead store data on test data file and take

   //use forOf loop to iterate throgh multiple userCredential test data

   for(let i of data.users)
  {
    await loginObj.doLogin(i.username, i.password);
    
    //put Assertion to verify whether login successfully done or not
    await expect(page.locator('//a[text()="Log out"]')).toHaveText("Log out");

    await page.locator('//a[text()="Log out"]').click();
  }     

});

