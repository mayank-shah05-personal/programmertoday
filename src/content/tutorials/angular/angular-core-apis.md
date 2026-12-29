---
title: "@angular/core APIs"
slug: "angular-core-apis"
date: "2020-01-20 01:30:00"
category: "angular"
categoryName: "Angular"
tags: ["angular core"]
excerpt: ""
---

<p>Implements Angular's core functionality, low-level services, and utilities.</p>



<p>Some of the core classes/interfaces/functions are as follows :</p>



### 1. EventEmitter



<p>It is a Class, In Angular, a component can emit an event using <strong>@Output</strong> and <strong>EventEmitter</strong>. Both are parts of the <strong>@angular/core</strong>.<br>It emit custom events synchronously or asynchronously, and register handlers for those events by subscribing to an instance.</p>



<p><strong>appchild.component.ts</strong></p>



```java
import { Component, EventEmitter, Output } from '@angular/core';
@Component({
    selector: 'app-child',
    template: `<button class='btn btn-primary' (click)="valueChanged()">Click me</button> `
})
export class AppChildComponent {
    @Output() valueChange = new EventEmitter();
    Counter = 0;
    valueChanged() { // You can give any function name
        this.counter = this.counter + 1;
        this.valueChange.emit(this.counter);
    }
}
```



<p>to emit values in the parent component.</p>



### 2. OnDestroy



<p>It is an interface, it is a lifecycle hook that is called when a directive, pipe, or service is destroyed. Use for any custom cleanup that needs to occur when the instance is destroyed.</p>



```java
// its own Definition

interface OnDestroy {
  ngOnDestroy(): void
}
```



```java
// Usage of ngOnDestroy()

@Component({selector: 'my-cmp', template: `...`})
class MyComponent implements OnDestroy {
  ngOnDestroy() {
    // ...
  }
}
```



### 3. OnInit



<p>It is an interface, it is a lifecycle hook that is called after Angular has initialized all data-bound properties of a directive. Define an <code>ngOnInit()</code> method to handle any additional initialization tasks.<br>It is invoked only once when the directive is instantiated.</p>



```java
// its own Definition

interface OnInit {
  ngOnInit(): void
}
```



```java
// Usage of ngOnInit()

@Component({selector: 'my-cmp', template: `...`})
class MyComponent implements OnInit {
  ngOnInit() {
    // ...
  }
}
```



### 4. ViewChild



<p>It is one of the decorators, it is a Property decorator that configures a view query. The change detector looks for the first element or the directive matching the selector in the view DOM. If the view DOM changes, and a new child matches the selector, the property is updated.</p>



```java
// EXAMPLE

import {Component, Directive, Input, ViewChild} from '@angular/core';

@Directive({selector: 'pane'})
export class Pane {
  @Input() id !: string;
}

@Component({
  selector: 'example-app',
  template: `
    <pane id="1" *ngIf="shouldShow"></pane>
    <pane id="2" *ngIf="!shouldShow"></pane>

    <button (click)="toggle()">Toggle</button>

    <div>Selected: {{selectedPane}}</div>
  `,
})
export class ViewChildComp {
  @ViewChild(Pane, {static: false})
  set pane(v: Pane) {
    setTimeout(() => { this.selectedPane = v.id; }, 0);
  }
  selectedPane: string = '';
  shouldShow = true;
  toggle() { this.shouldShow = !this.shouldShow; }
}
```



## Summary



<p>In this tutorial we learnt about the angular core APIs , few classes, interfaces and functions.<br>Hope you like it !</p>



<hr class="wp-block-separator is-style-dots"/>
