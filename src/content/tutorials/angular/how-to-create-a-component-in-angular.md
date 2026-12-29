---
title: "How to create a component in angular"
slug: "how-to-create-a-component-in-angular"
date: "2019-11-26 09:38:16"
category: "angular"
categoryName: "Angular"
tags: []
excerpt: ""
---

<p> In this tutorial we will understand how to create a component in angular application. We have already seen what is an angular component though, but we will look into it again. In Angular each functionality can be made as a component which can be used in the entire application just by importing it. So now we will look into the&nbsp;<strong>steps to create a component</strong>&nbsp;in angular.</p>



## Let's Begin ! - Just 2 Steps



### Step 1 :



<p>create a new directory inside app directory for better management of components(not mandatory)</p>



<p> <strong>&gt; mkdir contact</strong> </p>



### Step 2 :



<p>Now, create component by using command as below</p>



<p>&gt; ng g c contact --flat</p>



<p>-g : to generate</p>



<p>-c : for component</p>



<p>--flat in an option used to stop create a directory of same name as the name given in the above command, and create all files in the current directory. It puts the file in src/app instead of its own folder.</p>



<p>So the above command creates 4 files as shown below in this snapshot.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/create-angular-component-using-angular-cli.png" alt="create-angular-component-using-angular-cli" class="wp-image-441"/></figure></div>



<p><span style="text-decoration: underline;"><strong>This creates 4 files</strong>&nbsp;:</span></p>



<p><strong>contact.component.html</strong>&nbsp;file : file write the html content of your page exists.</p>



<p><strong>contact.component.spec.ts</strong>&nbsp;: file where you have the test cases</p>



<p><strong>contact.component.ts</strong>&nbsp;: file where you write the functionality and logics in this typescript.</p>



<p><strong>contact.component.css</strong>&nbsp;: file where you write the css content of the page.</p>



<pre class="wp-block-preformatted"> <strong>Next, Include this component in</strong>&nbsp;main app.component.html </pre>



<p> by&nbsp;<strong>including the tag in app.component.html</strong>&nbsp;as per the selector created in contact.component.ts</p>



```java
<app-contact></app-contact>
```



```java
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  constructor() { }
  ngOnInit() {
  }
}
```



## Summary



<p> In this tutorial, we learnt how to create a component in angular application and add the created component using its html selector tag to any other component like AppComponent here. Enjoy learning Angular.<br>Hope you liked it!</p>



<hr class="wp-block-separator is-style-dots"/>
