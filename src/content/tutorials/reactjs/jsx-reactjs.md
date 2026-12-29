---
title: "JSX - Reactjs"
slug: "jsx-reactjs"
date: "2020-12-30 01:28:32"
category: "reactjs"
categoryName: "ReactJs"
tags: ["JSX", "reactjs jsx"]
excerpt: ""
---

<p>JSX is a syntax extension to JavaScript. Stands for javascript XML. It allows us to write HTML along with javascript in react.</p>



<p>Look at the below variable declaration.</p>



```java
const test = <h1>Hello, world!</h1>;
```



<p>This tag syntax is neither a string nor HTML. It is called JSX, and it is a syntax extension to JavaScript.<br>JSX is recommended to use in React as it comes with the full power of JavaScript.</p>



<pre class="wp-block-verse"><strong>One Good Reason to answer Why JSX ?</strong></pre>



<p>Instead of artificially separating technologies by putting markup and logic in separate files, React separates concerns with loosely coupled units called “components” that contain both of them in single file.</p>



<p>Now adding expression in the JSX.</p>



<p><strong><span class="has-inline-color has-vivid-cyan-blue-color"><span style="text-decoration: underline;">Example</span></span></strong></p>



```java
const name = 'John Doe';
const element = <h1>Hello, {name}</h1>;

ReactDOM.render(
  element,
  document.getElementById('root')
);
```



<p>so you can add any kind of valid javascript expression inside the curly braces.</p>



## Summary



<p>In this article, we learnt about JSX in react.<br>Please let us know in the comments below about your thoughts and queries.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
