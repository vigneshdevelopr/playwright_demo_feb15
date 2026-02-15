import test, { expect } from "@playwright/test"

//first testcase

test("opening accenture website", async({page})=>{

    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.fill("#username", "student");
    await page.fill("#password","password123");
    await page.click("#submit");
    await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");







})

