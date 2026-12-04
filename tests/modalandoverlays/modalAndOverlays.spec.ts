import { test, expect } from '../../fixture';


/*
test('Fixture Test', async({testFix}) => {
    console.log("Test Fixture Test");
})*/



test('Modal and Overlays Toastr - Toaster type dropdown test', async ({ pom }) => {
    await pom.navigationPage.openPage('/pages/modal-overlays/toastr', pom.toastrPage.toastrHeader);
    await pom.toastrPage.selectingOptionFromToasterTypeDropdown("info");
    await expect(pom.toastrPage.toastTypeDropdown).toHaveValue("info");
});

test('Modal and Overlays Toastr - Position Option 1 dropdown test', async ({ pom }) => {
    await pom.navigationPage.openPage('/pages/modal-overlays/toastr', pom.toastrPage.toastrHeader);
    await pom.toastrPage.selectingOptionFromPositionDropdown("bottom-end");
    await expect(pom.toastrPage.postitionDropdownButton).toHaveText("bottom-end");
});

test('Modal and Overlays Toastr - Position Option 2 dropdown test', async ({ pom }) => {
    await pom.navigationPage.openPage('/pages/modal-overlays/toastr', pom.toastrPage.toastrHeader);
    await pom.toastrPage.selectingOptionFromPositionDropdownOption2("bottom-end");
    await expect(pom.toastrPage.postitionDropdownButton).toHaveText("bottom-end");
});

test('Modal and Overlays Toastr - Position Looping through all Items', async ({ pom }) => {
    await pom.navigationPage.openPage('/pages/modal-overlays/toastr', pom.toastrPage.toastrHeader);
    await pom.toastrPage.loopingOptionFromPositionDropdown();
});