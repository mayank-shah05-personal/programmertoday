---
title: "API call in Reactjs using fetch method"
slug: "api-call-in-reactjs"
date: "2020-12-30 00:54:54"
category: "reactjs"
categoryName: "ReactJs"
tags: ["fetch api", "React UseEffect", "api call in reactjs"]
excerpt: ""
---

<p>In this article we will see how to do a REST API call in a reactjs component using</p>



<ul><li>fetch method</li><li>inside useEffect hook</li></ul>



<p>Below is a sample code which demonstrates this.</p>



<p><span class="has-inline-color has-vivid-cyan-blue-color"><span style="text-decoration: underline;"><strong>Example</strong></span>:</span></p>


<pre>import React, { useEffect } from 'react';<br><br>function App() {<br><br>  // Note: the empty deps array [] means<br>  // this useEffect will run once<br>  // similar to componentDidMount()<br><br>  useEffect(() =&gt; {<br>   fetch("https://jsonplaceholder.typicode.com/todos/1")<br>   .then(res =&gt; res.json())<br>   .then(<br>   (result) =&gt; {<br>    console.log('result : ',result);<br>   },<br>   ).catch((e) =&gt; console.log(e))<br>  }, [])<br><br>return null<br>}<br><br>export default App;</pre>


## Summary



<p>In this article, we learnt how to call a rest api end point using fetch method in react useEffect hook.<br>Please let us know in the comments below about your thoughts and queries.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
