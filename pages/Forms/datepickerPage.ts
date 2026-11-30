import { Page, Locator, test } from '@playwright/test';
import { BasePage } from "../basePage";




export class DatepickerPage extends BasePage {
    readonly commonDatePickerHeader = this.page.getByText('Common Datepicker');
    readonly commonDatepickerInput = this.page.getByPlaceholder("Form Picker");
    constructor(page: Page) {
        super(page);
    }
    async isLoaded(): Promise<boolean> { return await this.commonDatePickerHeader.isVisible(); }

    async usingCommonDatePicker(inputDay: string) {

        await test.step(`Using the common Datepicker with inputday ${inputDay}`, async () => {


            await this.waitUntilLoaded();

            await this.commonDatepickerInput.click();

            await this.page.locator('.day-cell:not(.bounding-month)').getByText(inputDay, { exact: true }).click();
            // bounding-month
        });
    }

    async usingCommonDatePickerWithNextMonth(inputDay: number) {

        await test.step(`Using the common Datepicker with inputday ${inputDay} for the next Month`, async () => {

            await this.waitUntilLoaded();

            await this.commonDatepickerInput.click();

            let datepickerCurrentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent();
            const expectedMonth = await this.getExpectedMonthAndYearLongForm(inputDay);
            while (!datepickerCurrentMonthAndYear?.includes(expectedMonth)) {
                await this.page.locator('button.next-month').click();
                datepickerCurrentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent();
            }

            await this.page.locator('.day-cell:not(.bounding-month)').getByText(inputDay.toString(), { exact: true }).click();

            return
            // bounding-month

        });

    }


    async getCurrentDate(): Promise<string> {
        const date = new Date();
        const expectedDay = date.getDate().toString();
        const expectedMonth = date.toLocaleString('En-US', { month: 'short' });
        const expectedYear = date.getFullYear();
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`
        return expectedDate;
    }

    async getChosenDayOfCurrentMonth(day: number): Promise<string> {
        const date = new Date();
        date.setDate(day)
        const expectedDay = date.getDate().toString();
        const expectedMonth = date.toLocaleString('En-US', { month: 'short' });
        const expectedYear = date.getFullYear();
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`
        return expectedDate;
    }

    async getChosenDayOfNextMonth(day: number): Promise<string> {
        //todo
        const date = new Date();
        const currentMonth = date.getMonth();
        if (currentMonth === 11) {
            const year = date.getFullYear();
            date.setFullYear(year + 1)
            date.setMonth(0)
        } else {
            date.setMonth(currentMonth + 1)
        }
        date.setDate(day);
        const expectedDay = date.getDate().toString();
        const expectedMonth = date.toLocaleString('En-US', { month: 'short' });
        const expectedYear = date.getFullYear();
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`
        return expectedDate;
    }

    async getExpectedMonthAndYearLongForm(day: number): Promise<string> {

        const today = new Date();

        const date = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            1
        );

        date.setDate(day);
        const expectedMonth = date.toLocaleString('En-US', { month: 'long' });

        const expectedYear = date.getFullYear();
        const expectedDate = `${expectedMonth} ${expectedYear}`
        return expectedDate;
    }




}