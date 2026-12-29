---
title: "Angular decorators"
slug: "angular-decorators"
date: "2019-02-22 03:05:00"
category: "angular"
categoryName: "Angular"
tags: ["angular", "Angular decorators", "how to create a custom decorator", "custom decorator", "types of decorator"]
excerpt: ""
---

<p>The decorators in Typescript are like annotations in Java, They are just functions that can be used to add meta-data, properties or functions to the thing they are attached to. They give Angular the ability to store metadata for classes and streamline our workflow simultaneously.<br></p>



## Different Types of Angular Decorators



<p>Before we look at creating a custom decorator and why/how Angular uses them, let’s look at the different types of decorators that Angular offers. There are four main types:</p>



<ul><li><strong>Class decorators</strong> - e.g. @Component and @NgModule</li><li><strong>Property decorators</strong> for properties inside classes - e.g. @Input and @Output</li><li><strong>Method decorators</strong> for methods inside classes - e.g. @HostListener</li><li><strong>Parameter decorators</strong> for parameters inside class constructors - e.g. @Inject</li></ul>



### Examples:



<p><strong>Class decorator Example:</strong></p>



```java
@NgModule({
  declarations: [
    AppComponent, NavbarComponent, routingComponents, HomeComponent, 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFirestoreModule,
    FormsModule,
    RecaptchaModule.forRoot(), //For Recaptcha
  ],
  providers: [MetaService, Title],
  bootstrap: [AppComponent]
})
export class AppModule { }
```



<p>And</p>



```java
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
  })
export class AppComponent {
  title = 'ProgrammerToday';
}
```



#### List of decorators available in Angular:



<ul><li>@NgModule</li><li>@Component</li><li>@Injectable</li><li>@Directive</li><li>@Pipe</li><li>@Input</li><li>@Output</li><li>@HostBinding</li><li>@HostListener</li><li>@ContentChild</li><li>@ContentChildren</li><li>@ViewChild</li><li>@ViewChildren<br></li></ul>



## How to Create custom Decorator ?



<p>Let’s quickly make a decorator that we can use on a class to demonstrate this a little further.&nbsp;</p>



<p><strong>Example :</strong> This decorator is just going to simply log a message to the console:<br></p>



```java
function LoggerConsole() {
  console.log('This is a logger's log');
}
```



<p>Apply it over a class, for example</p>



```java
@Console
class SampleClass {
  constructor() {
    console.log('Hi!');
  }
}
```



<p><strong>OUTPUT</strong></p>



<p>This is a logger's log<br></p>



## Summary



<p>In this article we learnt what is a decorator, how many types of decorators, a couple of examples and how to create your own custom decorator.</p>



<p>Hope you like it !</p>



<hr class="wp-block-separator is-style-dots"/>
