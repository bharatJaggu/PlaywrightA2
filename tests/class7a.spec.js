//drag and drop 
import {test , expect} from "@playwright/test"; 

test("drag and drop 1 " , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    let element = await page.locator("#draggable"); 
    let source = await page.locator("#droppable") ;
    await element.dragTo(source); 
    await page.waitForTimeout(3000); 
})

test.skip("drag and drop 2 " , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.dragAndDrop("#draggable" , "#droppable"); 
    await page.waitForTimeout(3000); 
})

//
test.fixme("drag and drop 3 " , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    //hover() --> used to bring the cursor / pointer to the required destination 
    //mouse--> it is used perform mouse actions 
    
    // it will move the cursor on the given element 
    await page.locator("#draggable").hover() ; 
    //it will click (its still holding on to the left 
    //click of the mouse and not released the click) 
    //on the element it has moved earlier 
    await page.mouse.down(); 

    //it will hover to the given element while clicking on the earlier element 
    await page.locator("#droppable").hover() ; 
    // the left click will be released 
    await page.mouse.up() ; 

    await page.waitForTimeout(3000); 
})