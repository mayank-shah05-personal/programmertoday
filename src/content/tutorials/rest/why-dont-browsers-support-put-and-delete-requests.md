---
title: "Why don't browsers support PUT and DELETE requests ?"
slug: "why-dont-browsers-support-put-and-delete-requests"
date: "2020-02-27 01:00:00"
category: "rest"
categoryName: "Rest"
tags: ["Browsers do support PUT and DELETE"]
excerpt: ""
---

<div class="wp-block-image"><figure class="aligncenter size-large is-resized"><img src="/uploads/2020/02/why-dont-browsers-support-put-and-delete-requests-1024x576.png" alt="why-dont-browsers-support-put-and-delete-requests" class="wp-image-1177" width="507" height="284"/></figure></div>



<p style="font-size:18px"><em>Browsers</em> do support <strong>PUT </strong>and <strong>DELETE</strong>, but it is <strong>HTML</strong> that doesn't.</p>



<p style="font-size:18px">This is because HTML 4.01 and the final W3C HTML 5.0 spec both say that the only HTTP methods that their <code>form</code> elements should allow are GET and POST.</p>



<p style="font-size:18px">Web pages trying to use forms with <code>method="PUT"</code> or <code>method="DELETE"</code> would <strong>fall back to the default method, <code>GET</code> for all current browsers</strong>. This breaks the web applications' attempts to use appropriate methods in HTML forms for the intended action, and ends up giving a worse result — <code>GET</code> being used to delete things! </p>



<p style="font-size:18px"><strong>PUT </strong>as a form method makes no sense, you wouldn't want to PUT a form payload. <strong>DELETE </strong>only makes sense if there is no payload, so it doesn't make much sense with forms either.</p>



## Conclusion



<p style="font-size:18px">If using web browser to test a rest api of http method PUT or DELETE, it will not work and would fall back to default GET method and hence the REST API URL will not give proper response.</p>



<hr class="wp-block-separator is-style-dots"/>
