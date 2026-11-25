import { test , expect } from "@playwright/test" ; 

let url = "https://demowebshop.tricentis.com/"; 
let email = "bharat1234@gmail.com"; 
let password = "Bharat@123"; 

//test 1 --> books 
test ('test books 1 @san' , async ({page})=>{
    await page.goto(url)
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill(email); 
    await page.locator("#Password").fill(password); 
    await page.locator(".login-button").click() ;
    //click on the books button / link 
    await page.locator("a[href='/books']").first().click();
    await page.locator('h2 a[href="/health"]').click() ; 
    await page.locator("#add-to-cart-button-22").click() ; 
    let message = await page.locator(".content")
    await expect(message).toContainText("The product has been added to your "); 

    //click on shopping cart link 
    await page.locator("#topcartlink a span.cart-label").click() ; 
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/cart"); 
    let shop_message = await page.locator(".page-title"); 
    await expect(shop_message).toContainText("Shopping cart"); 
    
    await page.locator("#CountryId").selectOption("India"); 
    await page.locator("#ZipPostalCode").fill("560003");
    await page.locator("#termsofservice").check();
    //check() --> preffered when we are using th-e check boxes 


    //The product has been added to your 
})

test ('test books 2 @smoke' , async ({page})=>{
    await page.goto(url)
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill(email); 
    await page.locator("#Password").fill(password);
    await page.locator(".login-button").click() ;
    //click on the books button / link 
    //add health book to cart 
    /*using the method of chaining locators to over come traditional way of using 
    for and if */
    /* filter() --> it used to iterate through the given elements and search 
    for the given text by using hasText : value */ 
    await page.locator(".product-item").filter({hasText:"Health Book"})
    .locator(".product-box-add-to-cart-button").click() ;

    let message = await page.locator(".content")
    await expect(message).toContainText("The product has been added to your "); 

    //click on shopping cart link 
    await page.locator("#topcartlink a span.cart-label").click() ; 
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/cart"); 
    let shop_message = await page.locator(".page-title"); 
    await expect(shop_message).toContainText("Shopping cart"); 
    
    await page.locator("#CountryId").selectOption("India"); 
    await page.locator("#ZipPostalCode").fill("560003");
    await page.locator("#termsofservice").check();
    //check() --> preffered when we are using the check boxes 


    //The product has been added to your 
})



