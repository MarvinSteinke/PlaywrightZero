import { test, expect } from '../../fixture';




test('Datepicker -Common Datepicker tests', async ({ pom }) => {
    const dayToPick = 5;

    await pom.navigationPage.openPage('/pages/forms/datepicker', pom.datepickerPage.commonDatePickerHeader);
    await pom.datepickerPage.usingCommonDatePicker(dayToPick.toString());
    const expectedValue = await pom.datepickerPage.getChosenDayOfCurrentMonth(dayToPick);
    await expect(pom.datepickerPage.commonDatepickerInput).toHaveValue(expectedValue);

});


test('Datepicker -Common Datepicker Next Month tests', async ({ pom }) => {
    const dayToPick = 5;

    await pom.navigationPage.openPage('/pages/forms/datepicker', pom.datepickerPage.commonDatePickerHeader);
    await pom.datepickerPage.usingCommonDatePickerWithNextMonth(dayToPick);
    const expectedValue = await pom.datepickerPage.getChosenDayOfNextMonth(dayToPick);
    await expect(pom.datepickerPage.commonDatepickerInput).toHaveValue(expectedValue);

});


