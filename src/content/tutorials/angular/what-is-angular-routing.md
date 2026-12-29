---
title: "Angular - Routing"
slug: "what-is-angular-routing"
date: "2019-02-22 09:41:00"
category: "angular"
categoryName: "Angular"
tags: []
excerpt: ""
---

<p>In this tutorial we will learn about Angular Routing, Angular Routing is one of the important functionality in angular, it makes navigation faster.</p>



<p>Routing is a component in angular which is used for navigation in the application to navigate from one view to the other.</p>



## Steps to implement routing in your angular application



<p><strong>Step 1</strong>: add base tag</p>



```java
<base href="/">
```



<p><strong>Step 2</strong>: create or there already exist a routing module</p>



```java
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
  
const routes: Routes = [];
  
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```



<p>2 most important things to note here:</p>



<ol><li>create a routes constant array</li><li>In the imports add the RouterModule.forRoot(routes)</li></ol>



<p><strong>Step 3</strong>: In the src/app/app.module.ts add import</p>



```java
import { AppRoutingModule } from './app-routing.module';
```



<p>and add it in the Module imports as well</p>



```java
@NgModule({
  declarations: [
    ...
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
  })
```



<p><strong>Step 4</strong>: The router-outlet tag in app.component.html</p>



```java
<router-outlet></router-outlet>
```



<p>The &lt; router-outlet &gt; tells the router where to display routed views.</p>



<p>The RouterOutlet is one of the router directives that became available to the AppComponent because AppModule imports AppRoutingModule which exported RouterModule.</p>



<p><strong>Step 5</strong>: Add the anchor tags with routerLink and routerLinkActive directives to make the routing functional. Add this anchor tags in the page from where you want to access any other view.</p>



```java
<a routerLink=”/contact-form”></a>
```



## Lets Understand with an Example



<p>In this example we will be able to Add routes and open a contact form :</p>



<ol><li>ON - click of a button &amp;</li><li>ON - accessing the link directly in browser</li></ol>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-routing-on-click-of-a-button.png" alt="angular-routing-on-click-of-a-button" class="wp-image-445"/></figure></div>



### Step 1: Lets create a component called contact component



<pre class="wp-block-preformatted"> &gt;ng g c contact</pre>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/create-component-contact.png" alt="create-component-contact" class="wp-image-447"/></figure></div>



<p>In contact.component.html file add the below html for creating a simple contact form</p>



```java
<p>
contact works!
</p>

<div class="col-lg-4" >
<form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="form-horizontal">
  <h3 class="panel-title">Contact Form</h3>
  <div class="form-group">
    <label>Name</label>
    <input id="name" formControlName="name" type="text" class="form-control">
  </div>
  <div class="form-group">
    <label>Email</label>
    <input id="email" formControlName="email" type="text" class="form-control">
  </div>
  <div>
    <button type="submit" class="btn-primary">Submit</button>
  </div>
</form>
</div>
```



### Step 2: create a constant of path in AppRoutingModule &amp; also import the ContactComponent



<p>Below is the code of AppRoutingModule</p>



```java
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ContactComponent } from './contact/contact.component';
  
const routes: Routes = [
  {
    path : 'contact-form', component : ContactComponent
  }
];
  
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```



### Step 3: add anchor tag in app.component.html to call the contact form page



<p>add the below html block in app.component.html page, you can add it anywhere in this file. </p>



```java
<div style="text-align: center">
    <button><a routerLink="contact-form" >Click to open form</a></button>
</div>
<hr>
```



### Step 4: OUTPUT view of the page



<p> Open url&nbsp;<strong>localhost:4200</strong>&nbsp;, you will see this page below</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-routing-on-click-of-a-button-executed.png" alt="angular-routing-on-click-of-a-button-executed" class="wp-image-446"/></figure></div>



<p> Now, Click on the button&nbsp;<strong>“Click to open form”</strong>&nbsp;as shown in the above snapshot, Or directly open the url&nbsp;<strong>“localhost:4200/contact-form”</strong>&nbsp;this will open the contact form page as shown below in the snapshot.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-routing-from-the-url.png" alt="angular-routing-from-the-url" class="wp-image-444"/></figure></div>



## Summary



<p> You are now good to go with Routing in angular, here we created a simple contact form page which we called on click of a button. Benefit of using angular routing is that it makes the navigation faster, simpler within the application in between different views or pages without refreshing the entire page.<br>Hope you liked it! </p>



<hr class="wp-block-separator is-style-dots"/>
