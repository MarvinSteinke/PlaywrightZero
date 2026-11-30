import { Page, expect, test } from '@playwright/test';
import { BasePage } from "../basePage";




export class DialogPage extends BasePage {

    readonly openDialogHeader = this.page.getByText("Open Dialog", {exact:true});
    readonly openDialogParentHeader = this.openDialogHeader.locator("..");
    readonly openDialogOpenDialogWithComponentButton = this.openDialogParentHeader.getByRole('button',{name:"Open Dialog with component"});
    readonly openDialogOpenDialogWithTemplateButton = this.openDialogParentHeader.getByRole('button',{name:"Open Dialog with template"});
    readonly openDialogWithComponentDialog = this.page.locator('nb-dialog-container');
    readonly openDialogWithComponentTitleDialog =this.openDialogWithComponentDialog.getByText('This is a title passed to the dialog component',{ exact: true });
    readonly openDialogWithComponentTitleDialogButton =this.openDialogWithComponentDialog.getByRole('button',{ name:"Dismiss Dialog", exact: true });
    readonly openDialogWithComponentTitleDialogText = this.openDialogWithComponentDialog.locator('nb-card-body');

    constructor(page: Page) {
        super(page);
    }

    async isLoaded(): Promise<boolean> { return await this.openDialogHeader.isVisible() }


    /*// This Dropdown is different, the Option inside the dropdown are in another Container which makes the selection different used as a base function
    async selectingOptionFromToasterPositionDropdown(selectOption: string) {
        await this.waitUntilLoaded();
        await test.step(`Select Dropdown Toaster configuration - Position - Select Option ${selectOption}`, async () => {


        });


    }
    */
    // This is a standard Dropdown
    async clickOpenDialogWithComponent() {
        await this.waitUntilLoaded();
        await test.step(`Click the Open Dialog with Component under Open Dialog`, async () => {

        await this.openDialogOpenDialogWithComponentButton.click();

        });


    }



}