//book , computer , gift card , jewelry

import { test , expect} from "@playwright/test" ; 

let product = ['book' , 'computer' , "gift card" , "jewelry" ] ; 
let url = "https://demowebshop.tricentis.com/"; 
let email = "bharat1234@gmail.com"; 
let password = "Bharat@123"; 
//for(let i of value){
//}
for(let item of product){
    test(`search for product ${item} @reg`, async({page})=>{
    await page.goto(url)
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill(email); 
    await page.locator("#Password").fill(password); 
    await page.locator(".login-button").click() ;
    await page.locator("#small-searchterms").fill(item); 
    await page.getByRole('button' , {name :"Search"}).click() ; 
    await page.waitForTimeout(5000); 
})
}


