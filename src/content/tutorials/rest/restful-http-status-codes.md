---
title: "RESTful HTTP Status Codes"
slug: "restful-http-status-codes"
date: "2019-12-11 15:59:36"
category: "rest"
categoryName: "Rest"
tags: ["REST", "REST HTTP STATUS CODES", "REST HTTP CODE STANDARDS"]
excerpt: ""
---

## Http code Standards:



<p><strong>1xx</strong>: Informational - Communicates transfer protocol-level information<br><strong>2xx</strong>: Success -Indicates that the client’s request was accepted successfully.<br><strong>3xx</strong>: Redirection - Indicates that the client must take some additional action in order to complete their request.<br><strong>4xx</strong>: Client Error - This category of error status codes points the finger at clients.<br><strong>5xx</strong>: Server Error - The server takes responsibility for these error status codes.<br></p>



## Use HTTP status codes



<p><strong>200</strong> – OK – Eyerything is working<br><strong>201</strong> – OK – New resource has been created<br><strong>204</strong> – OK – The resource was successfully deleted<br><strong>304</strong> – Not Modified – The client can use cached data<br><strong>400</strong> – Bad Request – The request was invalid or cannot be served. The exact error should be explained in the error payload. E.g. „The JSON is not valid“<br><strong>401</strong> – Unauthorized – The request requires an user authentication<br><strong>403</strong> – Forbidden – The server understood the request, but is refusing it or the access is not allowed.<br><strong>404</strong> – Not found – There is no resource behind the URI.<br><strong>422</strong> – Unprocessable Entity – Should be used if the server cannot process the enitity, e.g. if an image cannot be formatted or mandatory fields are missing in the payload.<br><strong>500</strong> – Internal Server Error – API developers should avoid this error. If an error occurs in the global catch blog, the stracktrace should be logged and not returned as response.</p>



## Summary



<p>In this tutorial we learnt about REST Http Status Codes, the Most used Http status codes and its meaning.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
