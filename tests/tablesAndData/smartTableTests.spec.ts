import { test, expect } from '../../fixture';
test('Smart Table - Filter Age and check row count', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    const expectedCount = 5; // An die tatsächliche Anzahl anpassen

    await pom.smartTablePage.filterByAge('20');

    await expect(pom.smartTablePage.datatableRows)
        .toHaveCount(expectedCount);

});


test('Smart Table - Filter Age and validate Valencia record', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    // Filter by age 20
    await pom.smartTablePage.filterByAge('20');

    // Verify that 5 records are displayed
    await expect(pom.smartTablePage.datatableRows).toHaveCount(5);

    // Find Valencia by email
    const valenciaRow = await pom.smartTablePage.getRowByEmail(
        'valenciaolsen@comtours.com'
    );

    // Verify that Valencia exists exactly once
    await expect(valenciaRow).toHaveCount(1);
    
    // Verify the complete record
    await expect.soft(valenciaRow).toContainText('43');
    await expect.soft(valenciaRow).toContainText('Valencia');
    await expect.soft(valenciaRow).toContainText('Spence');
    await expect.soft(valenciaRow).toContainText('@Olsen');
    await expect.soft(valenciaRow).toContainText('valenciaolsen@comtours.com');
    await expect(valenciaRow).toContainText('20');

});
//TODO Exchange Newname with a TestData Object that comes from a JSON as Default and can be overwritten
test('Smart Table - Edit Users First Name by ID', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    const userID = 10;
    const newName = "Greta";

    await pom.smartTablePage.editUserFirstNameById(userID.toString(), newName)
    await pom.smartTablePage.editEmailById(userID.toString(), newName)
    await pom.smartTablePage.editUserLastNameById(userID.toString(), newName)
    await pom.smartTablePage.editUserNameById(userID.toString(), newName)
    await pom.smartTablePage.editAgeById(userID.toString(), newName)

    await expect(await pom.smartTablePage.getFirstNameById(userID.toString())).toHaveText(newName);

});
test('Smart Table - Edit Users Last Name by ID', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    const userID = 10;
    const newName = "Müller";

    await pom.smartTablePage.editUserLastNameById(userID.toString(), newName)


    await expect(await pom.smartTablePage.getLastNameById(userID.toString())).toHaveText(newName);

});
test('Smart Table - Edit Users Email by ID', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    const userID = 10;
    const newEmail = "Greta@gmx.de";

    await pom.smartTablePage.editEmailById(userID.toString(), newEmail)

    await expect(await pom.smartTablePage.getEmailById(userID.toString())).toHaveText(newEmail);

});
test('Smart Table - Edit Users Username by ID', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    const userID = 10;
    const newName = "Greta";

    await pom.smartTablePage.editUserNameById(userID.toString(), newName)
    await expect(await pom.smartTablePage.getUserNameById(userID.toString())).toHaveText(newName);

});
test('Smart Table - Edit User Age by ID', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    const userID = 10;
    const newAge = "55";
    await pom.smartTablePage.editAgeById(userID.toString(), newAge)

    await expect(await pom.smartTablePage.getAgeById(userID.toString())).toHaveText(newAge);

});
test('Smart Table - Edit User Name by ID', async ({ pom }) => {

    await pom.navigationPage.openPage('/pages/tables/smart-table', pom.smartTablePage.smartTableHeader);

    const userID = 10;
    const newName = "Greta";

    await pom.smartTablePage.editUserFirstNameById(userID.toString(), newName)
    await pom.smartTablePage.editEmailById(userID.toString(), newName)
    await pom.smartTablePage.editUserLastNameById(userID.toString(), newName)
    await pom.smartTablePage.editUserNameById(userID.toString(), newName)
    await pom.smartTablePage.editAgeById(userID.toString(), newName)

    await expect(await pom.smartTablePage.getFirstNameById(userID.toString())).toHaveText(newName);

});
