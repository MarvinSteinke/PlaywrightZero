import { Page, Locator, test } from '@playwright/test';
import { BasePage } from "./basePage";
import { PageManager } from './pageManager';


type groupHeaderNames = "Forms" | "Modal & Overlays" | "Extra Components" | "Charts" | "Tables & Data" | "Auth";


export class NavigationPage extends BasePage {
    readonly navigationHeader = this.page.locator('nb-sidebar.menu-sidebar');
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

    async isLoaded(): Promise<boolean> {

        //this.page.locator('a[title="IoT Dashboard"]');

        return await this.navigationHeader.isVisible();

        // The el is a element variable based on DashboardHeader for the Evaluate function to find the Attribute i want inside DashboardHeader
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
        const formsLink = this.page.getByRole('link', { name: destiny })
        await formsLink.click();
    }
    async navigateToDatepicker() {
       // const formsLink = this.page.getByRole('link', { name: "Datepicker" })
                await test.step(`Navigate to Forms - Datepicker`, async () => {
        await this.selectGroupHeader("Forms");
        const formsLink = this.page.getByRole('link', { name: this.destinyOptions.Datepicker })
        await formsLink.click()
                });
    }
    async navigateToFormsLayout() {
         await test.step(`Navigate to Forms - Form Layout`, async () => {
        await this.selectGroupHeader("Forms");
        const formsLink = this.page.getByRole('link', { name: this.destinyOptions.FormLayouts })
        await formsLink.click()
                });
    }

       async navigateToToastr() {
         await test.step(`Navigate to Modal & Overlays - Toastr`, async () => {
        await this.selectGroupHeader("Modal & Overlays");
        const formsLink = this.page.getByRole('link', { name: this.destinyOptions.Toastr })
        await formsLink.click()
                });
    }

           async navigateToSmartTable() {
         await test.step(`Navigate to Tables & Data - Smart Table`, async () => {
        await this.selectGroupHeader("Tables & Data");
        const formsLink = this.page.getByRole('link', { name: this.destinyOptions.SmartTable })
        await formsLink.click()
                });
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
        };
    }

}