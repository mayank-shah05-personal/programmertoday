---
title: "What is Reactjs ?"
slug: "what-is-reactjs"
date: "2020-12-27 16:35:35"
type: "page"
---

<div class="wp-block-image is-style-default"><figure class="aligncenter size-large"><img src="/uploads/2020/12/what-is-reactjs-programmertoday.png" alt="what-is-reactjs-programmertoday" class="wp-image-1600"/></figure></div>



<p></p>



# What is Reactjs ?



<p>A JavaScript library for building user interfaces. It is a flexible javascript library used to reusable UI components.<br>Basically react is the view layer and used to make the view for a web application.</p>



<p>It is an open source project created by Facebook.</p>



<p>Main advantage of using react is that it works on virtual DOM unlike the regular DOM which makes the rendering fast.</p>



<p><span class="has-inline-color has-vivid-green-cyan-color">React also streamlines and simplify how to store data and handle it using state and props.</span></p>



<p>It lets you create complex UIs by creating small and isolated piece of code called components.</p>



## React Components



<p>In React all the functionalities are created in the form of components, they are the building blocks of a react application. These components can be classified into two broadly.</p>



<ul><li>Class components</li><li>Function or Simple components</li></ul>



### Class components



<p>It is also known as the stateful component because they can hold or manage local state.</p>


<pre>class MyClassComponent extends React.Component { <br> render() { <br>  return ( <br>  &lt;div&gt;This is a Class component.&lt;/div&gt; <br>  ); <br> } <br>}<br><br>export default MyClassComponent</pre>


### Functional components



<p>The functional component is also known as a stateless component because they do not hold or manage state.</p>


<pre>function WelcomeUserName(props) { <br>  return &lt;h1&gt;Welcome, {props.name}&lt;/h1&gt;; <br>} </pre>


<p>or</p>


<pre>export const Parent : () =&gt; {<br><br>const name = "John";<br>const address = "address";<br><br>return(<br>  &lt;Child<br>   name = {name}<br>   address = {address}<br>   &gt;&lt;/Child&gt;<br>};</pre>


## Summary



<p>In this article, we learnt about what is Reactjs, also saw what is component and its types.<br>Please let us know in the comments below about your thoughts and queries.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>



<p></p>
