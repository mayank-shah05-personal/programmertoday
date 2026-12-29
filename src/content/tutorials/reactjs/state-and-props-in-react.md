---
title: "State and Props in React"
slug: "state-and-props-in-react"
date: "2020-12-30 00:33:42"
category: "reactjs"
categoryName: "ReactJs"
tags: []
excerpt: ""
---

<p>Let's see how React handles data. It's done in 2 ways using state and the props.</p>



## Props



<p>One of the method is using properties( a.k.a Props )<br>Lets see how to handle data using props:</p>



```java
export const Parent : () => {

  const name = "John";
  const address = "address";

  return(
	<Child
		name = {name}
		address = {address}
	></Child>
        )
};

interface IChild {
  name : string;
  address : string;
}

import React, FC from "react"; // FC : FunctionComponent

export const Child : FC<IChild> = (props) => {

  const fathersName = props.name;
  const address = props.address;

};
```



## State



<p>You can think of a state as a shopping cart, where you add/remove/modify items before the purchase.<br>In the same way here React has state where you can add/remove/modify data for a particular component or within the state of entire application.</p>


<pre>import React, {useState} from "react";<br><br>export const SampleFuncComponent : () =&gt; {<br><br>  const [name,setName] = useState("");<br>  const [flag,setFlag] = useState()&lt;boolean&gt;;<br><br>  const userName = "John Doe";<br>  const userActive = true;<br><br>  setName(userName);<br>  setFlag(userActive);<br><br>  // now you can use the state variables around this code<br><br>  const completeName = name; // "John Doe"<br>  <br>  if(flag){<br>    const active = flag; // true<br>  }<br><br>};</pre>
<h2><strong><span class="has-inline-color has-vivid-red-color">Summary</span></strong></h2>
<p>In this article, we learnt how react handles data between the components, two ways to transfer data using state and props.<br>Please let us know in the comments below about your thoughts and queries.<br>Hope you liked it !</p>
<p></p>


<hr class="wp-block-separator is-style-dots"/>
