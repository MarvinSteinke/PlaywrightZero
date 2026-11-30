
https://playground.bondaracademy.com/pages/iot-dashboard -> Website for the UI tests
//https://www.automationexercise.com/ -> Website for the API tests

The Baseline of this Project was the Udemy Course Playwright: Web Automation Testing from Zero to Hero. I further expanded on the things i learned and also tried things different than the course showed, i directly created this Project as a POM and expanded methods and functions to try out different things.

/*
Commands:

Multi editing command strg + alt + up / down


Installation:
npm ci -> clean install from the package-lock.json
npx playwright install -> installs playwright browsers
npm test -> execute Tests to check if it works



npm init playwright@latest -> creates a new folder from scratch for Playwright

Playwright Commands:
npx playwright test --ui -> starts the UI to test
npx playwright test -> start all tests
npx playwright show-report -> shows report
npx playwright test --project=chronium -> test start only in chrome browser
npx playwright test --project=chronium --headed -> starts browser aswell otherwise no browser
npx playwright test example.spec.ts --project=chronium -> start test in the example.spec.ts file
npx playwright test -g "The First Test" --project=chronium -> starts test with Name The First Test
npx playwright test --project=chronium --trace on -> activates Trace to see every click logs screenshots in report
npx playwright test --project=chronium --debug -> will open insepctor and browser debug mode
npm start -> starts the app

Start Recorder
npx playwright codegen

Faker library for generation of testdata  https://www.npmjs.com/package/@faker-js/faker
npm install --save-dev @faker-js/faker -> check link might change

For Hover elements open inspect -> sources -> hover over element -> F8 in windwos to freeze browser

Info, if it has a Promise when you hover over it requires async + await
Also this was more made as a library, some test might not execute but thats because i mainly wrote the syntax in here so i know how they are build
*/ 
```text
Get By Role
Role	HTML element
button	<button>, <input type="button">
link	<a href>
heading	<h1> through <h6> (with level)
textbox	<input>, <textarea>
checkbox	<input type="checkbox">
radio	<input type="radio">
combobox	<select>, ARIA combobox
listbox	<select multiple>, ARIA listbox
option	<option>
switch	role="switch"
tab	role="tab"
tabpanel	role="tabpanel"
dialog	<dialog>, role="dialog"
navigation	<nav>
main	<main>
banner	<header> (in body)
contentinfo	<footer> (in body)
region	<section> with name
article	<article>
list / listitem	<ul>/<ol> and <li>
row / cell / columnheader	<tr>/<td>/<th>
grid	<table role="grid">
menu / menuitem	role="menu" / role="menuitem"
progressbar	<progress> or role="progressbar"
tooltip	role="tooltip"
status	role="status" (live region)
alert	role="alert"
tree / treeitem	role="tree"
generic	<div>, <span> without ARIA
paragraph	<p>
img	<img> with alt
presentation / none	role="none"
```


understanding DOM
```text
Document
    <html>
        <head>
        <body>  
            <h1>.<p>.<div>

Beispiel
            <input _ngcontent-ryk-c194="" type="email" nbinput="" fullwidth="" id="inputEmail1" data-cy="inputEmail1" data-testid="inputEmail1" placeholder="Email" class="input-full-width size-medium status-basic shape-rectangle nb-transition">

```