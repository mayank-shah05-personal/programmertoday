---
title: "REST Webservices naming guidelines"
slug: "rest-webservices-naming-guidelines"
date: "2020-03-01 15:34:10"
category: "rest"
categoryName: "Rest"
tags: ["REST Webservices naming guidelines", "REST WebServices best practices"]
excerpt: ""
---

<p>In REST there is no strict naming rule conventions but there are certain guidelines which ensure that our webservices api URLs are easy to read and understand.</p>



<p>We are free to implement it in any way we want to.</p>



## Naming guidelines of REST WebServices



<p>Just remember Nothing is right or wrong here in naming REST URIs as these are not the rules but best practices.</p>



## 1. Simple Names



<p>As such nothing specific, but the naming of REST API should be self-describing and simple.</p>



<p><span style="text-decoration: underline;"><strong>Example</strong></span></p>



```java
/users/12345
/api?type=user&id=12345
```



## 2. Use Nouns not verbs



<p>Your URI should refer to a thing (a noun) and not an action (verb).</p>



<p> <strong><span style="text-decoration: underline;">Example</span></strong></p>



```java
http:&#47;&#47;www.programmertoday.com/rest/v1/users
http://www.programmertoday.com/rest/v1/users/{userId}
http://www.programmertoday.com/rest/v1/users/{userId}/orders
http://www.programmertoday.com/rest/v1/users/{userId}/orders/{order-id}

http://www.programmertoday.com/rest/v1/orders/{order-id}

http://www.programmertoday.com/rest/v1/products/{product-id}

we must avoid using uri names like below:
http://www.programmertoday.com/rest/v1/getUsers
http://www.programmertoday.com/rest/v1/getProducts
```



## 3. Try using Plural Nouns



<p>Though name can be in singular noun as well but well recommended is to use plural nouns.</p>



<p><span style="text-decoration: underline;"><strong>Example</strong></span></p>



<p>/employees which represents all employees<br>/employees/{emp-id} represents a particular employee</p>



## 4. Use lower case



<p> <strong><span style="text-decoration: underline;">Example</span></strong></p>



```java
Recommended
/employees/{emp-id} 

Not-Recommended
/Employees/{emp-id}
```



## 5. Use Hyphens(-) to sepreate two words



<p><strong><span style="text-decoration: underline;">Example</span></strong></p>



```java
/employees/{emp-id}
```



## 6. Do not use Underscores(_)



<p>Because Some search engines and browsers may concaternate the two words seperated by underscore.</p>



<p><strong><span style="text-decoration: underline;">Example</span></strong></p>



```java
Not-Recommended
/employees/{emp_id}
```



## 7. Filters like pagination, Limited search, sorting



<p>For requirements like these, we should not go and create seperate resources Rather we should use query params to achieve the same.</p>



<p><strong><span style="text-decoration: underline;">Example</span></strong></p>



```java
http:&#47;&#47;domain/rest/v1/orders?orders=Online

http://domain/rest/v1/products?category=toys&within=100
```



## 8. Do not name APIs with HTTP methods for CRUD operations



<p><strong><span style="text-decoration: underline;">Example</span></strong></p>



```java
HTTP GET : http://domain/rest/v1/products/{product-id}

HTTP DELETE : http://domain/rest/v1/products/{product-id} 

Not-recommended
http:&#47;&#47;domain/rest/v1/getorders
http://domain/rest/v1/remove/products
http://domain/rest/v1/delete/products
http://domain/rest/v1/updateproduct
```



## 9. Versioning



<p>Always version your API. Versioning helps you iterate faster and prevents invalid requests from hitting updated endpoints. It also helps smooth over any major API version transitions as you can continue to offer old API versions for a period of time.</p>



<p><strong><span style="text-decoration: underline;">Example</span></strong></p>



```java
HTTP GET : http://domain/rest/v1/products/{product-id}

HTTP GET : http://domain/rest/v2/products/{product-id}
```



## Summary



<p>In this tutorial, we learnt about the REST Webservices naming guidelines which one should follow not as a rule but as a good practice.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
