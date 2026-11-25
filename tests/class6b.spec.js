//screen shot 
import {test , expect } from "@playwright/test"; 

//screen shot of visible content in the website 
// test("visible screen shot" , async ({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.screenshot({path:"screen1.png"}) ; 
// })

//screen shot of the entire page in the given website 
// test("fullpage  screen shot" , async ({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.screenshot({path:"screen2.png" , fullPage :true }) ; 
// })

//screen shot given element in the website 
test("element  screen shot" , async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByRole("img" , {name :"Tricentis Demo Web Shop"})
    .screenshot({path:"screenShot/element.png"})
})
