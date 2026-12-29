import { Locator, Page } from "@playwright/test";

export class LoginPage{

    page:Page;
    loginLink:Locator;
    userNameField:Locator;
    passwordField:Locator;
    loginButton:Locator;

   constructor(page:Page)
   {
    this.page=page;
    this.loginLink=this.page.locator('//a[text()="Log in"]');
    this.userNameField=this.page.locator('//input[@id="loginusername"]');
    this.passwordField=this.page.locator('//input[@id="loginpassword"]')
    this.loginButton=this.page.locator('//button[text()="Log in"]');
   }

    async doLogin(uName:string, pword:string)
    {

    //click on login option
    await this.loginLink.click();

    //Enter username
    await this.userNameField.fill(uName);

    //Enter password
    await this.passwordField.fill(pword);

    //Click on Login Button
    await this.loginButton.click();

    }
}