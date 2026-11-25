import { test } from "../fixtures/myFixture.spec";

import { expect } from "@playwright/test"

test("login test @smoke" , async({webPage})=>{
    await webPage.waitForTimeout(3000); 
})