import { test, expect } from "@playwright/test"

test("Edit lead using CSS locators", async ({ page }) => {

    test.setTimeout(120000);

   await page.goto("http://leaftaps.com/opentaps/control/main")

    await page.locator("#username").fill("Demosalesmanager")

    await page.locator("[id='password']").fill("crmsfa")

    await page.locator("[class='decorativeSubmit']").click()

    await page.locator("div>a").nth(1).click()

    await page.locator("[href='/crmsfa/control/leadsMain']").click()

    await page.locator("a[href$='findLeads']").click()

    await page.locator("[class='linktext'][href*='partyId=']").first().click()

    await page.locator("a[href*='updateLeadForm']").click()

let companyName = page.locator("#updateLeadForm_companyName");
    await companyName.clear();
    await companyName.fill("Workspan");

    let annualRevenue = page.locator("#updateLeadForm_annualRevenue");
    await annualRevenue.clear();
    await annualRevenue.fill("24 LPA");

    let departmentName = page.locator("#updateLeadForm_departmentName");
    await departmentName.clear();
    await departmentName.fill("Sales");

    let description = page.locator("#updateLeadForm_description");
    description.clear();
    description.fill("I have updated it");

    await page.locator("[value='Update']").click()

    await expect(page.locator("#viewLead_companyName_sp")).toContainText("Workspan")

    await expect(page.locator("#viewLead_annualRevenue_sp")).toContainText("$24.00")

    await expect(page.locator("#viewLead_description_sp")).toContainText("I have updated it")

    await expect(page.locator("#viewLead_departmentName_sp")).toContainText("Sales")


    let title = await page.title()
    console.log(`Title after editing the lead is: ${title}`)

})