import { test, expect } from "@playwright/test";

test("Create a Lead using Playwright locators", async ({ page }) => {
    test.setTimeout(120000);

    // 1. Navigate to the URL
    await page.goto("http://leaftaps.com/opentaps/control/main", { waitUntil: "domcontentloaded" });

    // 2-3. Enter username and password
    await page.getByLabel('Username',{exact:true}).fill('Demosalesmanager')
    await page.getByRole('textbox',{name:'Password',exact:true}).fill('crmsfa')

    // 4. Click the Login button
    await page.getByRole("button", { name: "Login" }).click();

    // 5. Click CRM/SFA

    await page.getByText('CRM/SFA',{exact:true}).click()


    // 6. Click Leads
    await page.getByText('Leads',{exact:true}).click()

    // 7. Click Create Lead
    await page.getByRole("link", { name: "Create Lead", exact: true }).click();

    // 8-14. Fill the form, finding each field by its row
    await page.getByRole("row")
        .filter({ hasText: "Company Name" })
        .getByRole("textbox").first()
        .fill("Nium");

    await page.getByRole("row")
        .filter({ hasText: "First name" })
        .getByRole("textbox").first()
        .fill("Chandru");

    await page.getByRole("row")
        .filter({ hasText: "Last name" })
        .getByRole("textbox").nth(1)
        .fill("Kumar");

    await page.getByRole("row")
        .filter({ hasText: "Salutation" })
        .getByRole("textbox").first()
        .fill("Mr");

    await page.getByRole("row")
        .filter({ hasText: "Title" })
        .getByRole("textbox").first()
        .fill("QA Engineer");

    await page.getByRole("row")
        .filter({ hasText: "Annual Revenue" })
        .getByRole("textbox").first()
        .fill("100000");

    await page.getByRole("row")
        .filter({ hasText: "Department" })
        .getByRole("textbox").nth(1)
        .fill("Testing");

    // 15. Fill the phone number
    await page.getByRole("row")
        .filter({ hasText: "Phone Number" })
        .getByRole("textbox").nth(1)
        .fill("9876543210");

    // 16. Click Create Lead
    await page.getByRole("button", { name: "Create Lead" }).click();

    // Verify the lead was created
    await expect(page.locator("#viewLead_companyName_sp")).toContainText("Nium");


});
