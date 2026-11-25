//attribute method of locating an element 
//tag_name[key=value]
//a[href="/books"]

//case 1 
// even when the attribute method of identifying the element is not locating
//a single element then chose the parent tag along with the attribute 

//case 2 
// use  
// first()--> it will choose the first occurance 
// last() --> it will choose the last occurance 
// nth(index) --> it will choose the given occurance wrt to index values 

import{test , expect} from "@playwright/test" ; 

test("books page @reg" , async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/"); 
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill("bharat1234@gmail.com"); 
    await page.locator("#Password").fill("Bharat@123"); 
    await page.locator(".login-button").click() ;
    //click on the books button / link 
    await page.locator("a[href='/books']").first().click() ;

    //drop down 
    //change sort by to Price: High to Low
    await page.locator("#products-orderby").selectOption("Price: High to Low"); 
    //change display to 12 
    await page.locator("#products-pagesize").selectOption("12"); 
    //change view as to list 
    await page.locator("#products-viewmode").selectOption("List"); 
    await page.waitForTimeout(3000); 
})

//selectOption(value)--> it is used to select the required option from the given dropdown  
//note-> the selectOption accepts the string value present in the drop down 
