---
title: "Idempotency - REST Http methods"
slug: "idempotency-rest-http-methods"
date: "2019-12-11 15:55:27"
category: "rest"
categoryName: "Rest"
tags: ["REST webservices", "Rest idempotency", "Rest idempotent methods"]
excerpt: ""
---

<p>To define, it means if REST APIs make multiple requests and&nbsp;<code>have the same effect</code>&nbsp;as making a single request then that REST call is called idempotent.</p>



<p>In a similar way, there are idempotent HTTP methods, that if called multiple times does not produce different outcomes.<br></p>



## Which methods are idempotent and which not?



<pre class="wp-block-preformatted">GET, PUT, DELETE, HEAD, OPTIONS and TRACE <strong><code>are idempotent</code>.</strong></pre>



<pre class="wp-block-preformatted"><strong>POST is <code>NOT idempotent</code>.</strong></pre>



## Understand WHY !



<p>1. <strong>HTTP - GET, HEAD, OPTIONS and TRACE</strong></p>



<p>These methods are for retrieving data so invoking these methods will not write any data to the server, hence these methods are idempotent.</p>



<p>2. <strong>HTTP - PUT</strong></p>



<p>Usually - not always - PUT APIs are used for performing update operations to a resource/record. Even if the PUT API is being called N number of times, the very first call will do the update but the next N-1 calls will not do any change as they will just overwrite what has already been written, hence PUT is idempotent too.</p>



<p>3. <strong>HTTP - DELETE</strong></p>



<p>When you invoke N number of DELETE requests, the very first request will delete the resource/record but the other N-1 calls to this method will not do any further deletions for Obvious reasons as the record has already been deleted, hence DELETE is idempotent.</p>



<p>4. <strong>HTTP - POST</strong></p>



<p>Usually - not everytime - POST APIs are used to create a new resource/record on server. And if you make N number of requests, then N number of resources/records will be created on the server, hence POST is not idempotent.<br></p>



## REST webservices Hello world tutorial



<p>Next Follow this - <a href="https://programmertoday.com/rest-jersey-hello-world-rest-api-example/">tutorial and learn how to create REST webservices using Jersey(library).</a><br></p>



## Summary



<p>In this article we learnt about idempotency in REST Http Status Codes, its meaning and its Understanding.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
