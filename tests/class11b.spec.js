//ddt using csv file 
//install csv plugin npm install csv-parse
import{test , expect} from "@playwright/test" ; 
import fs from "fs" ; 
import { parse } from "csv-parse/sync"; 

//step 1 --> store the path 
let csvPath = "testData/data.csv"
//step 2 --> read the file 
let data = fs.readFileSync(csvPath , "utf-8"); 
let records = parse(data, {
    columns:true, 
    skip_empty_lines : true , 
    skip_records_with_error : true , 
    skip_records_with_empty_values : true 
})

for (let lData of records){
    test(`login for user ${lData.email} @endToEnd`, async({page})=>{
    await page.goto(url);
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill(lData.email); 
    await page.locator("#Password").fill(lData.password); 
    await page.locator(".login-button").click() ;
    let logout = await page.getByRole("link" ,{name :"Log out"}); 
    await expect(logout).toBeVisible() ; 
    await page.waitForTimeout(5000); 
})
}

