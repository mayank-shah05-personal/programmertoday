---
title: "Angular app Files and its explanation / Files Explanation"
slug: "angular-app-files-and-its-explanation-files-explanation"
date: "2019-11-21 04:05:27"
category: "angular"
categoryName: "Angular"
tags: []
excerpt: ""
---

<p>In this tutorial we will understand the angular file-structure of a project and see each default file, folder created and its uses.</p>



<div class="wp-block-image"><figure class="aligncenter size-large is-resized"><img src="/uploads/2019/12/angular-project-file-structure-visual-studio-code.png" alt="angular-project-file-structure-visual-studio-code" class="wp-image-429" width="560" height="655"/></figure></div>



# Files used in Angular 7 App folder



<ul><li><strong>src folder</strong>: This is the folder which contains the main code files related to your angular application.</li><li><strong>app folder</strong>: The app folder contains the files, you have created for app components.</li><li><strong>app.component.css</strong>: This file contains the cascading style sheets code for your app component.</li><li><strong>app.component.html</strong>: This file contains the html file related to app component. This is the template file which is used by angular to do the data binding.</li><li><strong>app.component.spec.ts</strong>: This file is a unit testing file related to app component. This file is used along with other unit tests. It is run from Angular CLI by the command ng test.</li><li><strong>app.component.ts</strong>: This is the most important typescript file which includes the view logic behind the component.</li><li><strong>app.module.ts</strong>: This is also a typescript file which includes all the dependencies for the website. This file is used to define the needed modules to be imported, the components to be declared and the main component to be bootstrapped.</li><li><strong>e2e folder</strong>: end-to-end testing files for the project are contained here.</li></ul>



## Other Important files



<ul><li><strong>package.json</strong>: This is npm configuration file. It includes details about your website's package dependencies along with details about your own website being a package itself.</li><li><strong>package-lock.json</strong>: This is an auto-generated and modified file that gets updated whenever npm does an operation related to node_modules or package.json</li><li><strong>angular.json</strong>: It is very important configuration file related to your angular application. It defines the structure of your app and includes any settings associated with your application. Here, you can specify environments on this file (development, production). This is the file where we add Bootstrap file to work with Angular 7.</li><li><strong>.gitignore</strong>: This file is related to the source control git.</li><li><strong>.editorconfig</strong>: This is a simple file which is used to maintain consistency in code editors to organize some basics such as indentation and whitespaces.</li><li><strong>assets folder</strong>: This folder is a placeholder for resource files which are used in the application such as images, locales, translations etc.</li><li><strong>environments folder</strong>: The environments folder is used to hold the environment configuration constants that help when building the angular application. The constants are defined in 2 separate .ts files (environment.ts and environment.prod.ts), where these constants are used within the angular.json file by the Angular CLI. For example, if you run the ng build command, it will build the application using the development environment settings, whereas the command ng build ?prod will build the project using the production environment settings.</li><li><strong>browserslist</strong>: This file is used by autoprefixer that adjusts the CSS to support a list of defined browsers.</li><li><strong>favicon.ico</strong>: This file specifies a small icon that appears next to the browser tab of a website.</li><li><strong>index.html</strong>: This is the entry file which holds the high level container for the angular application.</li><li><strong>karma.config.js</strong>: This file specifies the config file for the Karma Test Runner, Karma has been developed by the AngularJS team which can run tests for both AngularJS and Angular 2+</li><li><strong>main.ts</strong>: As defined in angular.json file, this is the main ts file that will first run. This file bootstraps (starts) the AppModule from app.module.ts , and it can be used to define global configurations.</li><li><strong>polyfills.ts</strong>: This file is a set of code that can be used to provide compatibility support for older browsers. Angular 7 code is written mainly in ES6+ language specifications which is getting more adopted in front-end development, so since not all browsers support the full ES6+ specifications, pollyfills can be used to cover whatever feature missing from a given browser.</li><li><strong>styles.css</strong>: This is a global css file which is used by the angular application.</li><li><strong>tests.ts</strong>: This is the main test file that the Angular CLI command ng test will use to traverse all the unit tests within the application and run them.</li><li><strong>tsconfig.json</strong>: This is a typescript compiler configuration file.</li><li><strong>tsconfig.app.json</strong>: This is used to override the tsconfig.json file with app specific configurations.</li><li><strong>tsconfig.spec.json</strong>: This overrides the tsconfig.json file with app specific unit test configurations.</li></ul>



## Summary



<p> In this tutorial, we learnt about the file structure of the angular application, it's various files and folder structures and the type of information it stores.<br>Hope you liked it! </p>



<hr class="wp-block-separator is-style-dots"/>
