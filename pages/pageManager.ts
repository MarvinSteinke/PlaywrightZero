import { Page, expect } from '@playwright/test';
import { DashboardPage } from "./dashboardPage";
import { NavigationPage } from "./navigationPage";
import { FormsLayoutPage } from "./Forms/formsLayoutPage";
import { ToastrPage } from "./ModalAndOverlays/toastrPage";
import { DatepickerPage } from "./Forms/datepickerPage";
import { SmartTablePage } from "./tablesAndData/smartTablePage";
import { TooltipsPage } from './ModalAndOverlays/tooltipsPage';
import { DialogPage } from './ModalAndOverlays/dialogPage';
export class PageManager {

    // Step 1 Add Variable Name
    readonly page: Page;
    readonly dashboardPage: DashboardPage;
    readonly navigationPage: NavigationPage;
    readonly formsLayoutPage: FormsLayoutPage;
    readonly toastrPage: ToastrPage;
    readonly datepickerPage: DatepickerPage;
    readonly smartTablePage : SmartTablePage;
    readonly tooltipsPage : TooltipsPage;
    readonly dialogPage: DialogPage;

    // Step 2 add the Page to Constructor
    constructor(page: Page) {
        this.page = page;
        this.dashboardPage = new DashboardPage(this.page);
        this.navigationPage = new NavigationPage(this.page,this);
        this.formsLayoutPage = new FormsLayoutPage(this.page);
        this.toastrPage = new ToastrPage(this.page);
        this.datepickerPage = new DatepickerPage(this.page);
        this.smartTablePage = new SmartTablePage(this.page);
        this.tooltipsPage = new TooltipsPage(this.page);
        this.dialogPage = new DialogPage(this.page);
    }   
    //Step 3 Add Getter for the Page not needed cause removed private Tag from variablen and readonly basically does that
   /* getDashboardPage(): DashboardPage {
        return this.dashboardPage;
    }
    
    getNavigationPage(): NavigationPage {
        return this.navigationPage;
    }
    getFormsLayout(): FormsLayout {
        return this.formsLayout;
    } */
}