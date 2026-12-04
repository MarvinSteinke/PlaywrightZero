import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from "./basePage";
import { PageManager } from './pageManager';


type groupHeaderNames = "Forms" | "Modal & Overlays" | "Extra Components" | "Charts" | "Tables & Data" | "Auth";


export class NavigationPage extends BasePage {
    readonly navigationHeader = this.page.locator('nb-sidebar.menu-sidebar');
    readonly loadedLocator = this.navigationHeader;
    private readonly destinyOptions = {
        Datepicker: "Datepicker",
        FormLayouts: "Form Layouts",
        Dialog: "Dialog",
        Window: "Window",
        Popover: "Popover",
        Toastr: "Toastr",
        Tooltip: "Tooltip",
        SmartTable: "Smart Table" 
    } as const;

    private readonly destinyParentOptions = {
        Forms: "Forms",
        ModalAndOverlays: "Modal & Overlays",
    } as const;
    // Page Manager wird dependency injected. im PM wird die derzeitige Instant direkt mitgegeben mit this
    constructor(page: Page, private readonly pageManager: PageManager) {
        super(page);
    }

    async openDashboard(): Promise<void> {
        await this.page.goto('/pages/iot-dashboard', { waitUntil: 'domcontentloaded' });
        await this.pageManager.dashboardPage.waitUntilLoaded();
    }

    async openPage(path: string, pageTitle: Locator): Promise<void> {
        await this.page.goto(path, { waitUntil: 'domcontentloaded' });
        await expect(pageTitle).toBeVisible({ timeout: 15_000 });
    }


    private async checkIfNavigationHeaderIsExpanded() {
        await this.waitUntilLoaded();

        const isExpanded = await this.navigationHeader.evaluate(
            el => el.classList.contains('expanded')
        );

        if (!isExpanded) {
            await this.page.locator('g[data-name="menu-2"]').click();
        }
        /*const checkIfExpanded = await this.navigationHeader.evaluate(el => el.getAttribute('aria-expanded') === 'true');
        if (!checkIfExpanded)
        {
            this.page.locator('.sidebar-toggle').click();
        }
*/

    }

    private async selectGroupHeader(groupHeaderTitle: string) {
        await this.checkIfNavigationHeaderIsExpanded();
        const groupHeader = this.page.getByRole('link', { name: groupHeaderTitle });
        await groupHeader.scrollIntoViewIfNeeded();
        const checkIfExpanded = await groupHeader.evaluate(el => el.getAttribute('aria-expanded') === 'true');
        if (!checkIfExpanded) {
            await groupHeader.click();
        }
    }
    async navigateToDestiny(destiny: string) {
        const groupHeader = await this.selectDestiny(destiny);
        await this.selectGroupHeader(groupHeader);
        const destinationLink = this.page.getByRole('link', { name: destiny, exact: true });
        const destinationHref = await destinationLink.getAttribute('href');
        if (!destinationHref) {
            throw new Error(`Could not find a destination URL for "${destiny}".`);
        }
        const destinationPath = new URL(destinationHref, this.page.url()).pathname;

        await Promise.all([
            this.page.waitForURL(url => url.pathname === destinationPath, { timeout: 15_000 }),
            destinationLink.click(),
        ]);
        await expect(this.getPageTitleLocator(destiny)).toBeVisible({ timeout: 15_000 });
    }



    private async selectDestiny(destiny: string): Promise<groupHeaderNames> {
        let pickedDestiny: string;
        switch (destiny) {
            case this.destinyOptions.Datepicker: pickedDestiny = this.destinyParentOptions.Forms; break;
            case this.destinyOptions.FormLayouts: pickedDestiny = this.destinyParentOptions.Forms; break;
            case this.destinyOptions.Dialog: pickedDestiny = this.destinyParentOptions.ModalAndOverlays; break;
            case this.destinyOptions.Window: pickedDestiny = this.destinyParentOptions.ModalAndOverlays; break;
            case this.destinyOptions.Popover: pickedDestiny = this.destinyParentOptions.ModalAndOverlays; break;
            case this.destinyOptions.Toastr: pickedDestiny = this.destinyParentOptions.ModalAndOverlays; break;
            case this.destinyOptions.Tooltip: pickedDestiny = this.destinyParentOptions.ModalAndOverlays; break;
            case this.destinyOptions.SmartTable: pickedDestiny = "Tables & Data"; break;
            default: throw new Error(`Destiny ${destiny} is not defined in the selectDestiny function`);
        }
        return pickedDestiny as groupHeaderNames;

    }

    // Das kann möglicherweise aus den jeweiligen Page Klassen dann aufgerufen werden aka statt this.page ein getter aus der Seite.
    /* async validateNavigatedPageIsReached(pageName:string)
     {
         let expectedPageNameLocator:Locator;
         switch(pageName)
         {
             case this.destinyOptions.FormLayouts: expectedPageNameLocator = this.page.getByText('Using the Grid', { exact: true }); break;
             case this.destinyOptions.Datepicker: expectedPageNameLocator = this.page.getByText('Common Datepicker', { exact: true }); break;
             case this.destinyOptions.Dialog: expectedPageNameLocator = this.page.getByText('Open Dialog', { exact: true }); break;
             case this.destinyOptions.Window: expectedPageNameLocator = this.page.getByText('Window Form', { exact: true }); break;
             case this.destinyOptions.Popover: expectedPageNameLocator = this.page.getByText('Popover Position', { exact: true }); break;
             case this.destinyOptions.Toastr: expectedPageNameLocator = this.page.getByText('Toaster configuration', { exact: true }); break;
             case this.destinyOptions.Tooltip: expectedPageNameLocator = this.page.getByText('Tooltip With Icon', { exact: true }); break;
             default: throw new Error(`PageName ${pageName} is not defined in the PageName Array function`);
         }
         return expectedPageNameLocator!;
     }
 */
    getPageTitleLocator(pageName: string) {

        const locator = this.pageTitleLocators[pageName];

        if (!locator) {
            throw new Error(`PageName ${pageName} is not defined`);
        }

        return locator;
    }

    private get pageTitleLocators(): Record<string, Locator> {
        return {
            [this.destinyOptions.FormLayouts]: this.pageManager.formsLayoutPage.formsLayoutHeader,
            [this.destinyOptions.Datepicker]: this.page.getByText('Common Datepicker', { exact: true }),
            [this.destinyOptions.Dialog]: this.page.getByText('Open Dialog', { exact: true }),//this.pageManager.dialog.pageTitle,
            [this.destinyOptions.Window]: this.page.getByText('Window Form', { exact: true }),//this.pageManager.window.pageTitle,
            [this.destinyOptions.Popover]: this.page.getByText('Popover Position', { exact: true }),
            [this.destinyOptions.Toastr]: this.pageManager.toastrPage.toastrHeader,
            [this.destinyOptions.Tooltip]: this.pageManager.tooltipsPage.tooltipHeader,
            [this.destinyOptions.SmartTable]: this.pageManager.smartTablePage.smartTableHeader,
        };
    }

}