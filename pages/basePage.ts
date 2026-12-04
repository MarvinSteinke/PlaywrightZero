import { expect, test, type Locator, type Page } from '@playwright/test';


export interface IPage {
    readonly loadedLocator: Locator;
}


export abstract class BasePage implements IPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    abstract readonly loadedLocator: Locator;

    async waitUntilLoaded(): Promise<void> {
        const className = this.constructor.name;
        await test.step(`Check if site ${className} is loaded`, async () => {
            await expect(this.loadedLocator, `[${className}] Failed to load!`)
                .toBeVisible({ timeout: 20_000 });
        });
    }
}
