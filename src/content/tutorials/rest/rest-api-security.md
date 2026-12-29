---
title: "REST API Security"
slug: "rest-api-security"
date: "2020-04-01 22:30:00"
category: "rest"
categoryName: "Rest"
tags: ["Secure REST APIs", "REST API Security", "Ways to Secure APIs"]
excerpt: ""
---

<p style="font-size:18px">Security is the biggest API technology challenge seen today to be solved. Organizations today Understand the Need for REST API Security or any API Security for that matter.</p>



<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img src="/uploads/2020/03/REST-API-Security-min-e1585680330484.png" alt="Secure REST APIs" class="wp-image-1260" width="300" height="300"/></figure></div>



## Why is Security Important?



<p>Api Security is one of the biggest challenge that everyone including IT organizations want to see solved. Solving Security related issues will lead to growth of APIs.</p>



<p>In case your API does not have an Authorization/Authentication mechanism, it might lead to misuse of your API, loading the servers and the API itself, making it less responsive to others.</p>



## Factors Not to Overlook



<div class="wp-block-image"><figure class="aligncenter size-large is-resized"><img src="/uploads/2020/04/why-is-REST-API-Security-important.png" alt="why-is-REST-API-Security-important" class="wp-image-1314" width="494" height="389"/></figure></div>



### 1. Protection of Data :



<p>Data protection is one of the most important security concern. It is really very important to define access rights to different kinds of api methods (especially PUT and Delete methods).</p>



<p>Good level of authentication is needed to access these apis and these should also be logged for audit.</p>



### 2. Protection against Attacks :



<p>There are several kinds of attacks which can occur on APIs, to name a few</p>



<p><strong>Injection Attacks :</strong> </p>



<p>Like the SQL injection and the XSS cross site scripting attack, where an attacker code which is malicious is injected or embedded to a non-secure applications or softwares.<br>In case of APIs untrusted data can be transferred to the APIs as a query or command and if this data is successfully injected as the input to the APIs can do a lot of damage or leak information.<br>You can handle this by adding input validations and constraints.</p>



<p><strong>DoS Attack :</strong></p>



<p>In Denial of Service attack, attackers pushed a load of messages to the server in this case the API servers.<br>With the aim to request the server multiple invalid requests making the API non-functional.<br>In case someone succeeds in making a DoS attack, it meants that who-so-ever was the consumer or user of those API services will not be able to access it anymore.</p>



<p><strong>Exposing Senstive Data :</strong></p>



<p>Senstive data may include information like user personal information, tokens, passwords, social security details, banking details like credit cards etc. This Sensitive data requires high security, for this sensitive data can be encrypted using many techniques like SSL certificates, TLS.</p>



<p><strong>Authorized Access Only :</strong></p>



<p>Authorization is one important factor to pay attention to. Missing on this part may lead to access to valuable or senstive information. It can make the service vulnerable to attackers or any user who is not suppose to have that extra peace of information for that matter. Proper access controls should be given to it's users.</p>



### 3. Anti-Farming :



<p>Today, RESTful API's most common use case is the online Booking industry, many Huge websites have a business model of consuming multiple multi-sector services like Hotel, airline ticketing, movie tickets, etc and taking advantage of APIs actually built by other individual companies in these sectors.</p>



<p>In cases like these if your APIs are not secured it does not have an auth mechanism, it may lead to miss-use of your APIs and also it can have performance issues or it can become non-responsive to other users.</p>



<hr class="wp-block-separator is-style-dots"/>



## Ways to Secure APIs :)



<p>RESTful APIs are stateless, so the auth security must not depend on the session or cookie alone, these auth parameters should be validated on each and every request to the server most likely using the headers. There are multiple ways to secure RESTful APIs, we will put light into some of them below.</p>



<ol><li><strong> Basic Auth</strong></li><li><strong> API Keys</strong></li><li><strong> OAuth</strong></li><li><strong> JWT </strong></li></ol>



## 1. Basic Authentication



<p>Probably One of the simplest way to implement access controls in RESTful APIs. It does not require any cookies or sessions, it just passes auth credentials through the HTTP headers.</p>



<p>So it involves the Client sending userid and password seperated by a single colon encoded with Base64 all together in a string.</p>



<p>Example : userid "<strong>maverick</strong>" and password "<strong>pass123</strong>" seperated by single colon.</p>



<p>maverick:pass123</p>



<p><strong>Authorization</strong>: Basic bWF2ZXJpY2s6cGFzczEyMw==</p>



<p>The basic auth is not very secure method of user authentication, the most serious flaw with basic auth is that you pass userid and password over the network in the header in the form of encoded string.</p>



<p>But Still if you are using this technique then it should be used with TLS or SSL (https)protocol in order to protect sensitive information.</p>



## 2. API Keys



<p>API keys are for projects or applications, authentication is for users. For Example, Google Cloud exposing API Keys to access it and identify the application.</p>



<p>While API keys identify the calling project, they don't identify the calling user. For instance, if you have created an application that is calling an API, an API key can identify the application that is making the call, but not the identity of the person who is using the application.</p>



<p><strong>You use API Keys when :</strong></p>



<ul><li>You do want to block anonymous traffic. API keys identify an application's traffic for the API producer.</li><li>You want to control the number of calls made to your API.</li><li>You want to identify usage patterns in your API's traffic.</li></ul>



<p><strong>You cannot use API Keys for :</strong></p>



<ul><li>Identifying individual users — API keys don't identify users, they identify projects. Secure authorization.</li><li>Identifying the creators of a project/application.</li></ul>



## 3. OAuth 2



<p>The OAuth 2.0 is an authorization framework that enables a third-party application to obtain limited access to an HTTP service, either on behalf of a resource owner or by allowing the third-party application to obtain access on its own behalf. <a href="https://tools.ietf.org/html/rfc6749">RFC 6794</a> .</p>



<p>OAuth gained popularity from usage by Google, Facebook, Microsoft and Twitter, who allow usage of their accounts to be shared with third-party applications or websites.</p>



<p>OAuth works over HTTPS and authorizes devices, APIs, applications and servers with access tokens rather than credentials.</p>



<p>OAuth 2.0 can be used to read data of a user from another application without compromising the user’s personal and sensitive data, like user credentials. For Example user using Facebook OAuth login for logging into Quora. It also supplies the authorization workflow for web, desktop applications, and mobile devices.</p>



<p>To simplify, you can thing it as a hotel key card. If you have that key card, you can get access to you room and other resources. But how do you get a Key card? You will have to do an authentication of your identity and booking at the front desk reception. After they authenticate you and give you the key card, you get access to other resources of the hotel as well.</p>



<p><strong>OAuth Tokens :</strong></p>



<p>The OAuth uses tokens, to authorize user. Access Tokens and the refresh tokens.</p>



<p><strong>Access Tokens :</strong></p>



<p>Are the tokens used by the client to access the resource API, they have an expiry. This is not something used by sercret clients but are available with public clients.</p>



<p><strong>Refresh Tokens :</strong></p>



<p>These tokens can live much longer like in days,months,years. This token is used to get new access tokens. To get a Refresh tokens applications typically need secret clients with authentication.</p>



<p>Access token can also be put in the authorization header, eg:</p>



<p><strong>Authorization: Bearer 0123456789abcxyz</strong></p>



## 4. JWT - Json Web Token



<p>What is <strong>JSON Web Token</strong>, or <strong>JWT </strong>(pronounced as “<strong>jot</strong>”)? It is one of the Token authentication standard. It allows you to digitally sign information(called as claims) with a signature which can be verified later with a secret signing key.</p>



<p>JWT can store any type of data, which like OAuth access tokens should be passed in the authorization header.</p>



<p>Authorization: Bearer JWT</p>



<p><strong>Authorization: Bearer </strong>eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.<br>eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ik1hdmVyaWNrIiwiaWF0IjoxNTE2MjM5MDIyf.<br> qkBSwSUiWDRyLlG4STgn1w0VIAbA1qEtqSBZ2g8Kgc4</p>



### Anatomy of JWT



<p>A JWT token looks like this </p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2020/03/rest-security-jwt-token-anatomy-min.png" alt="rest-security-jwt-token-anatomy" class="wp-image-1262"/></figure></div>



```java
<Header in Red>.<Payload in blue>.<Signature in green>
```



<p><strong>Header Section</strong></p>



<p>Json Structure whihch consists of the algorithm type and the type of token, for example here algo is of type HS256 and type of token as JWT.</p>



```java
{
  "alg": "HS256",
  "typ": "JWT"
}
```



<p>Then this JSON is Base64 Encoded and it looks something like this </p>



<p class="has-text-color has-vivid-red-color">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</p>



<p><strong>Payload</strong></p>



<p>The second part of the JWT token is the payload, which has the user data which used intend to pass and other information related to the token.</p>



```java
{
  "sub": "1234567890",
  "name": "Maverick",
  "iat": 1516239022
}
```



<p><strong>sub </strong>: is the Subject<br><strong>name </strong>: name of the user<br><strong>iat </strong>: Issued At is dateTime in number format</p>



<p>Then this payload JSON is Base64 Encoded and it looks something like this </p>



<p class="has-text-color has-vivid-purple-color">eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ik1hdmVyaWNrIiwiaWF0IjoxNTE2MjM5MDIyfQ</p>



<p><strong>Signature</strong></p>



<p>The signature in JWT is part of token which is used to verify the user/sender of the JWT is who they claim they are.</p>



```java
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  
your-256-bit-secret

)
```



<p>Signature is a combination of [ Base64 encoded header + base64 encoded payload and the secret ] using the algorithm specified HMACSHA256.</p>



<p class="has-text-color has-pale-cyan-blue-color"> qkBSwSUiWDRyLlG4STgn1w0VIAbA1qEtqSBZ2g8Kgc4 </p>



<p>And the complete encoded JWT token with the signature and the secret will look something like this</p>



<p>eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9. eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ik1hdmVyaWNrIiwiaWF0IjoxNTE2MjM5MDIyfQ.qkBSwSUiWDRyLlG4STgn1w0VIAbA1qEtqSBZ2g8Kgc4</p>



<p>Try it out : Create your own JWT token here - <a href="https://jwt.io/">https://jwt.io/</a></p>



<figure class="wp-block-image size-large"><img src="/uploads/2020/03/rest-security-jwt-token-header-payload-signature-min-1024x688.png" alt="rest-security-jwt-token-header-payload-signature" class="wp-image-1258"/></figure>



## How JWT works ?



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2020/03/rest-security-how-jwt-token-works-min-e1585684578143-1024x493.png" alt="rest-security-how-jwt-token-works" class="wp-image-1261"/></figure></div>



### How Secure is JWT ?



<p>Remember not to put sensitive information in it for example password, id's, SSN, etc.</p>



### What if someone Steals my JWT ?



<p>So you have to be careful about it, how you pass your JWT, it should pass through HTTPS protocol and it should be in conjunction with other established authentication mechanisms like the OAuth, etc.</p>



### JWT Use case



<p>These days JWT being very common can be used for <strong>authentication</strong>, in <strong>Single sign on</strong>, <strong>Subsequent API request authorization</strong>.</p>



## Summary



<p>In this article, we looked into one of the most challenging part in APIs, the REST API Security. We looked into some of the important factors which makes the API security even more important to understand.</p>



<p>Then we looked into various ways to secure REST APIs. To name a few methods like Basic Authentication, API keys, OAuth2, JWT.</p>



<p>I hope you liked this article ! Please leave your comments below.</p>



<hr class="wp-block-separator is-style-dots"/>



<hr class="wp-block-separator is-style-wide"/>



<p><strong>Related posts</strong></p>
