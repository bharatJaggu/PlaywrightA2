import {test , expect} from "@playwright/test"; 
//open the website and login 

//test the dashboard test 1 
//testing for shopping cart page test 2 
//check out page test 3 

//hooks 
//beforeEach 
//afterEach 
//when the given set of tests are independent and a 
// set of actions are common before and after all the tests 

//note --> the context and page have to be globally defined 

let context ; 
let page ; 

test.beforeEach(async({browser})=>{
    context = await browser.newContext() ; 
    page = await context.newPage() ; 
    await page.goto("https://demowebshop.tricentis.com/"); 
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill("bharat1234@gmail.com"); 
    await page.locator("#Password").fill("Bharat@123"); 
    await page.locator(".login-button").click() ;
})

test("books" , async()=>{
    await page.locator("a[href='/books']").first().click();
    await page.locator('h2 a[href="/health"]').click() ; 
    await page.locator("#add-to-cart-button-22").click() ; 
    let message = await page.locator(".content")
    await expect(message).toContainText("The product has been added to your ");  
})

test("shopping cart" , async()=>{
    await page.locator("#topcartlink a span.cart-label").click() ; 
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/cart"); 
    let shop_message = await page.locator(".page-title"); 
    await expect(shop_message).toContainText("Shopping cart"); 
    await page.locator("#CountryId").selectOption("India"); 
    await page.locator("#ZipPostalCode").fill("560003");
    await page.locator("#termsofservice").check();
})

test("books1" , async()=>{
    await page.locator("a[href='/books']").first().click();
    await page.locator('h2 a[href="/health"]').click() ; 
    await page.locator("#add-to-cart-button-22").click() ; 
    let message = await page.locator(".content")
    await expect(message).toContainText("The product has been added to your ");  
})

test("shopping cart1" , async()=>{
    await page.locator("#topcartlink a span.cart-label").click() ; 
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/cart"); 
    let shop_message = await page.locator(".page-title"); 
    await expect(shop_message).toContainText("Shopping cart"); 
    await page.locator("#CountryId").selectOption("India"); 
    await page.locator("#ZipPostalCode").fill("560003");
    await page.locator("#termsofservice").check();
})

test.afterEach(async()=>{
    await page.getByRole("link" , {name :"Log out"}).click();
})
