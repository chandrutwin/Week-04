// In this program we are going to automate Leaftap's aplication only by using CSS selectors

import { test, expect } from "@playwright/test";

test("Using only CSS locators- Create Lead in Leaftap", async ({ page }) => {

    await page.goto("http://leaftaps.com/opentaps/control/main");

    await page.locator("#username").fill("Demosalesmanager");

    await page.locator("[id='password']").fill("crmsfa");

    await page.locator("[class='decorativeSubmit']").click();

    await page.locator("div>a").nth(1).click();

    await page.locator("[href='/crmsfa/control/leadsMain']").click();

    await page.locator("[href$='createLeadForm']").click();

    await page.locator("#createLeadForm_companyName").fill("Nium");

    await page.locator("[id='createLeadForm_firstName']").fill("Chandru");

    await page.locator("[name='lastName'][id='createLeadForm_lastName']").last().fill("Kumar");

    await page.locator("input[name='personalTitle']").fill("Mr.");

    await page.locator("#createLeadForm_generalProfTitle").fill("SDET");

    await page.locator("[name='departmentName']").fill("Technology");

    await page.locator("#createLeadForm_annualRevenue").fill("12 Lakh");

    await page.locator("#createLeadForm_primaryPhoneNumber").fill("9283748293");

    await page.locator("[name='submitButton']").click();

    await expect(page.locator("#viewLead_companyName_sp")).toContainText("Nium");

    await expect(page.locator("#viewLead_firstName_sp")).toContainText("Chandru");

    await expect(page.locator("#viewLead_statusId_sp")).toContainText("Assigned");

    let title = await page.title();
    console.log(`Title after creating the lead is: ${title}`)

})

