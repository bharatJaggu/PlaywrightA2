//playwright locators 
import { test , expect } from "@playwright/test"; 
let email = "bharat1234@gmail.com"; 
let pwd = "Bharat@123";
test("playwright locators @reg" , async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/"); 
    await page.getByRole("link",{name :"Log in"}).click() ; 
    await page.getByLabel("Email:").fill(email); 
    await page.getByLabel("Password:").fill(pwd); 
    await page.getByRole("button", {name : "Log in"}).click() ; 
    //check whether the logout button is visible 
    let logoutBtn = await page.getByRole("link" , {name :"Log out"}); 
    await expect(logoutBtn).toBeVisible() ; 
    await page.waitForTimeout(3000); 
    // click on books and navigate to books page 
    await page.getByRole("link", {name :"Books"}).first().click() ; 
    //click on add to cart button of health book
    await page.locator(".product-item").filter({hasText:"Health Book"})
    .getByRole("button" , {name :"Add to cart"}).click() ; 
    // write an assertion to check whether confirmation message is displayed 
    let message1 = await page.getByText("The product has been added to your "); 
    await expect(message1).toBeVisible() ; 
    //display the text in the confirmation message 
    let displayMsg = await page.getByText("The product has been added to your ").textContent() ; 
    console.log(displayMsg); 
})
//getByRole() --> first preffered 
//getBylabel() --> used when label tag is available 
//getByPlaceholder() --> when placeholder attribute is present 
//getByText() --> when locating an element wrt to text on the website or page 
//getByAltText() --> when element is an image with an alternative text available 











