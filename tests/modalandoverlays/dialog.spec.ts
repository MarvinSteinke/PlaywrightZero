import { test, expect } from '../../fixture';

test('dialog test', async ({ pom }) => {
    await pom.navigationPage.openPage('/pages/modal-overlays/dialog', pom.dialogPage.openDialogHeader);
    await pom.dialogPage.clickOpenDialogWithComponent();
    await expect(pom.dialogPage.openDialogWithComponentTitleDialogText).toHaveText(" Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras convallis tincidunt tincidunt. Vestibulum vulputate maximus massa vel tristique. Suspendisse potenti. Duis aliquet purus sed dictum dictum. Donec fringilla, purus at fermentum imperdiet, velit enim malesuada turpis, quis luctus arcu arcu nec orci. Duis eu mattis felis. Quisque sollicitudin elementum nunc vel tincidunt. Vestibulum egestas mi nec iaculis varius. Morbi in risus sed sapien ultricies feugiat. Quisque pulvinar mattis purus, in aliquet massa aliquet et. ");
});
