import { test as base, expect } from '@playwright/test';
import { PageManager } from './pages/pageManager';
// testfix is a test to see how Fixture dependencies
type myFixtures = {
    pom: PageManager
    testFix: PageManager
}


export const test =base.extend<myFixtures>({
    pom: async ({page}, use, testInfo) => {
        const diagnostics: string[] = [];
        page.on('pageerror', error => diagnostics.push(`pageerror: ${error.message}`));
        page.on('requestfailed', request => {
            const errorText = request.failure()?.errorText;
            if (errorText && !/ABORTED/i.test(errorText)) {
                diagnostics.push(`requestfailed: ${request.url()} (${errorText})`);
            }
        });

        const pm = new PageManager(page);
        await page.goto("/");
        await expect(pm.dashboardPage.loadingSpinnerFirstLoad).toBeHidden();
        await use(pm);

        if (testInfo.status !== testInfo.expectedStatus) {
            const details = [`Final URL: ${page.url()}`, ...diagnostics];
            if (diagnostics.length === 0) {
                details.push('No page errors or failed requests were captured.');
            }
            await testInfo.attach('browser-diagnostics', {
                body: details.join('\n'),
                contentType: 'text/plain',
            });
        }
    },
    testFix: async ({pom}, use) => {
        await pom.navigationPage.openDashboard();
        await pom.dashboardPage.clickToggleButton("Light");
        await use(pom)
    } 
})

export { expect } from '@playwright/test';