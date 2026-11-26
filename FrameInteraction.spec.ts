import { test, expect } from "@playwright/test"

test("Interact with frames and alerts in W3 School", async ({ page }) => {

    test.setTimeout(120000);

    // Handle the confirm alert: log it, check its type, and accept it
    page.on("dialog", async (alert) => {

        const message = alert.message()
        console.log(`Alert Message is: ${message}`)

        const alertType = alert.type()
        console.log(`Alert type is: ${alertType}`)
        expect(alertType).toBe("confirm")

        await alert.accept()

    })

    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
    
    // Total count of frames (the main page counts as one)
    const frames = page.frames()
    console.log(`Total count of frames: ${frames.length}`)
    expect(frames.length).toBeGreaterThan(1)

    // Print the url and title of each frame
    for (let i = 0; i < frames.length; i++) {

        const url = frames[i].url()
        console.log(`The url of frame at position ${i} is ${url}`)

        const title = await frames[i].title()
        console.log(`The title of frame at position ${i} is ${title}`)

    }

    // Click Try it using the frame object
    const frame = page.frame({ name: "iframeResult" })
    await frame?.locator("//button[@onclick='myFunction()']").click()

    // Verify the result using frameLocator (no second click, so only one alert)
    const frameRef = page.frameLocator("//iframe[@id='iframeResult']")
    await expect(frameRef.locator("#demo")).toContainText("You pressed OK!")

})