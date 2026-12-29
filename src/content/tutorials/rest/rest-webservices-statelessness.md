---
title: "REST WebServices Statelessness"
slug: "rest-webservices-statelessness"
date: "2020-03-01 12:02:00"
category: "rest"
categoryName: "Rest"
tags: ["REST WebServices Statelessness", "REST", "Advantages of REST being Stateless"]
excerpt: ""
---

<p>The Statelessness means not having any state, REST means Representational State Transfer, which boils down to the same things that the server hosting REST does not store any state about the client session on its side.</p>



<p>Each request from the client to server must contain all of the information necessary to understand the request, and it cannot take advantage of any stored context on the server. Session state is therefore kept entirely on the client. Client is responsible for storing and handling all application state related information on client side.</p>



<p>To maintain statelessness, one should not store authorization details of client on the server, each request to the server should contain all the required details. As each request is considered to be a new request.</p>



## Advantages of REST being Stateless :



<ol><li>It has drastically reduced the code - by reducing the code of server side snychronization logic.</li><li>East to scale up, as there are no sessions to maintain so any server can handle multiple requests.</li><li>Easy to cache as well.</li><li>Server knows about each request by each client as the client carries all required information with each request, and can be tracked.</li><li>Web services need not maintain the client's previous interactions.</li></ol>



## Summary



<p>In this tutorial we learnt about the statelessness of REST apis and its advantages.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>



<p></p>
