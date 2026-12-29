---
title: "How to create a form in angular"
slug: "how-to-create-a-form-in-angular"
date: "2019-11-26 09:40:04"
category: "angular"
categoryName: "Angular"
tags: []
excerpt: ""
---

<p> In this tutorial we will learn how to create a form in angular 7 application. We will make a form like below.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-form-contact-form.png" alt="angular-form-contact-form" class="wp-image-442"/></figure></div>



<p>Before we head to create the form, let’s understand the basics:</p>



<pre class="wp-block-preformatted"><strong>There are 2 types of forms</strong>&nbsp;:
1. Template driven forms
2. Model driven or Reactive forms </pre>



## 1. Template driven forms



<p>The template driven approach makes use of built-in directives to build forms such as&nbsp;<code>ngModel</code>,&nbsp;<code>ngModelGroup</code>, and&nbsp;<code>ngForm</code>&nbsp;available from the&nbsp;<code>FormsModule</code>&nbsp;module.</p>



<p>When to use ?</p>



<ul><li>where forms are small</li><li>Simple validations</li><li>migrating from angular 1 to angular 2</li></ul>



<p>Advantage:</p>



<ul><li>easier to create</li><li>less code</li></ul>



## 2. Model driven or Reactive forms



<p>The model driven approach of creating forms in Angular 6 makes use of&nbsp;<code>FormControl</code>,&nbsp;<code>FormGroup</code>&nbsp;and&nbsp;<code>FormBuilder</code>&nbsp;available from the&nbsp;<code>ReactiveFormsModule</code>&nbsp;module.</p>



<p>When to use ?</p>



<ul><li>Where forms are big</li><li>validations are complex</li></ul>



<p>Reactive forms have majorily two classes:</p>



<ul><li>FormGroup : can be considered as a collection of FormControls and other FormGroups</li><li>FormControl : to bind the properties with the html elements</li></ul>



<p>At first, we will create an instance of FormGroup class and link it to the html form. Then, we will create a number of instances of FormControl as many number of form elements.</p>



## Let’s Begin !



<p><strong>Step 1</strong>: Registering the reactive forms module in app.module.ts</p>



<pre class="wp-block-preformatted"> import { ReactiveFormsModule } from '@angular/forms';</pre>



<p> and</p>



<pre class="wp-block-preformatted"> imports: [ BrowserModule, AppRoutingModule, ReactiveFormsModule ], </pre>



<p><strong>Step 2</strong>: Creating a FormGroup in app.component.ts</p>



```java
import { Component, OnInit } from '@angular/core';
import {FormGroup, FormControl} from '@angular/forms';
  
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent{
  title = 'my-dream-app';
  contactForm : FormGroup;
  
  constructor(){}
  ngOnInit(){
    this.contactForm = new FormGroup({
      name: new FormControl(),
      email: new FormControl()
    });
  }
  
  onSubmit(): void{
    console.log(this.contactForm.value);
  }
}
```



<p> we will print the values entered in the form to the console log.</p>



<p><strong>Step 3</strong>: Associating FormGroup with the HTML view</p>



```java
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



<p><strong>Output</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-form-contact-form-output.png" alt="angular-form-contact-form-output" class="wp-image-443"/></figure></div>



## Summary



<p> In this tutorial, we learnt about how to create a form in angular application and different types of form.<br>Hope you liked it!</p>



<hr class="wp-block-separator is-style-dots"/>
