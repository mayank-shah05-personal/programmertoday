---
title: "REST Jersey Hello World REST API Example"
slug: "rest-jersey-hello-world-rest-api-example"
date: "2019-12-11 16:04:40"
category: "rest"
categoryName: "Rest"
tags: ["REST", "REST Jersey example", "REST jersey Hello World REST API Example"]
excerpt: ""
---

<p>In this tutorial we will learn how to make a jersey based rest web services project in a java. And if you are new to rest web services this tutorial will also help you create your first basic sample rest api project.<br></p>



## Libraries used



<blockquote class="wp-block-quote"><p>Jersey 2.28</p><p>Note : Jersey 2.28 library has been released and is available in maven central! Jersey 2.28, the first Jakarta EE implementation of JAX-RS 2.1 has finally been released.<br>https://jersey.github.io/</p></blockquote>



## Tools used



<blockquote class="wp-block-quote"><p>Maven<br>JDK 1.8 (even 1.6 would work fine)<br>Eclipse/IntelliJ(you can use whichever you are comfortable with)<br>Tomcat Server 8</p></blockquote>



## These steps are followed in this tutorial.



## it's Damn Easy !



<p><strong>Step 1</strong>: create a java web project in eclipse and convert it to maven project.<br><strong>Step 2</strong>: add jersey dependency in pom.xml and update the project.<br><strong>Step 3</strong>: create an API class.<br><strong>Step 4</strong>: in the web.xml add the servlet and servlet mapping.<br><strong>Step 5</strong>: Just run the project,&nbsp;<strong>Hurray !</strong><br></p>



## POM Dependencies



<pre class="wp-block-preformatted">&lt;properties&gt;
    &lt;jersey2.version&gt;2.28&lt;/jersey2.version&gt;
    &lt;jaxrs.version&gt;2.1.1&lt;/jaxrs.version&gt;
&lt;/properties&gt;

&lt;dependencies&gt;
  &lt;!-- JAX-RS --&gt;
      &lt;dependency&gt;
          &lt;groupId&gt;javax.ws.rs&lt;/groupId&gt;
          &lt;artifactId&gt;javax.ws.rs-api&lt;/artifactId&gt;
          &lt;version&gt;${jaxrs.version}&lt;/version&gt;
      &lt;/dependency&gt;
      &lt;!-- Jersey 2.28 --&gt;
      &lt;dependency&gt;
          &lt;groupId&gt;org.glassfish.jersey.containers&lt;/groupId&gt;
          &lt;artifactId&gt;jersey-container-servlet&lt;/artifactId&gt;
          &lt;version&gt;${jersey2.version}&lt;/version&gt;
      &lt;/dependency&gt;
      &lt;dependency&gt;
          &lt;groupId&gt;org.glassfish.jersey.core&lt;/groupId&gt;
          &lt;artifactId&gt;jersey-server&lt;/artifactId&gt;
          &lt;version&gt;${jersey2.version}&lt;/version&gt;
      &lt;/dependency&gt;

&lt;!-- add the below dependency for the below reason, otherwise it throws Injection Exception --&gt;
      &lt;dependency&gt;
          &lt;groupId&gt;org.glassfish.jersey.inject&lt;/groupId&gt;
          &lt;artifactId&gt;jersey-hk2&lt;/artifactId&gt;
          &lt;version&gt;2.28&lt;/version&gt;
      &lt;/dependency&gt;
&lt;/dependencies&gt;
  </pre>



<blockquote class="wp-block-quote"><p>Here is the reason. Starting from Jersey 2.26, Jersey removed HK2 as a hard dependency. It created an SPI as a facade for the dependency injection provider, in the form of the InjectionManager and InjectionManagerFactory. So for Jersey to run, we need to have an implementation of the InjectionManagerFactory. There are two implementations of this, which are for HK2 and CDI.</p></blockquote>



## 1. API code



<pre class="wp-block-preformatted">package com.programmertoday.restjersey.api;

import javax.ws.rs.GET;
import javax.ws.rs.Path;

@Path("/api")
public class JerseyResource {

  @GET
  @Path("/message")
    public String getMyMessage()
    {
          return "Hello World - its Jersey 2 REST API";
    }
}
 </pre>



## 2. Web.xml



<pre class="wp-block-preformatted">&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;web-app xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
xmlns="http://java.sun.com/xml/ns/javaee" 
xsi:schemaLocation="http://java.sun.com/xml/ns/javaee 
http://java.sun.com/xml/ns/javaee/web-app_3_0.xsd" 
id="WebApp_ID" version="3.0"&gt;
  
  &lt;display-name&gt;RESTful_Project&lt;/display-name&gt;
  &lt;welcome-file-list&gt;
    &lt;welcome-file&gt;index.html&lt;/welcome-file&gt;
    &lt;welcome-file&gt;index.htm&lt;/welcome-file&gt;
    &lt;welcome-file&gt;index.jsp&lt;/welcome-file&gt;
    &lt;welcome-file&gt;default.html&lt;/welcome-file&gt;
    &lt;welcome-file&gt;default.htm&lt;/welcome-file&gt;
    &lt;welcome-file&gt;default.jsp&lt;/welcome-file&gt;
  &lt;/welcome-file-list&gt;
  
  &lt;servlet&gt;
        &lt;servlet-name&gt;jersey-serlvet&lt;/servlet-name&gt;
        &lt;servlet-class&gt;org.glassfish.jersey.servlet.ServletContainer&lt;/servlet-class&gt;
        &lt;init-param&gt;
              &lt;param-name&gt;jersey.config.server.provider.packages&lt;/param-name&gt;
              &lt;param-value&gt;com.programmertoday.restjersey.api&lt;/param-value&gt;
        &lt;/init-param&gt;
        &lt;load-on-startup&gt;1&lt;/load-on-startup&gt;
    &lt;/servlet&gt;
    
    &lt;servlet-mapping&gt;
        &lt;servlet-name&gt;jersey-serlvet&lt;/servlet-name&gt;
        &lt;url-pattern&gt;/rest/*&lt;/url-pattern&gt;
    &lt;/servlet-mapping&gt;
      
&lt;/web-app&gt;
      </pre>



## TEST the code



<p>Add a tomcat server and run the project !!</p>



<p>Using any REST client OR any web browser like google chrome open the below url to hit the api.</p>



<p>http://localhost:8080/RESTful_Project/rest/api/message</p>



<figure class="wp-block-embed"><div class="wp-block-embed__wrapper">
http://localhost:8080/RESTful_Project/rest/api/message
</div></figure>



## Summary



<p>In this article we learnt how to create a simple Jersey based REST API Project and how to run it, its Super simple and easy !.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
