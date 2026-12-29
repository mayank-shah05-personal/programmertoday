---
title: "REST Jackson API Hello World REST API Example"
slug: "rest-jackson-api-hello-world-rest-api-example"
date: "2019-12-11 16:07:54"
category: "rest"
categoryName: "Rest"
tags: ["REST", "REST Jackson API hello world example", "REST jackson api"]
excerpt: ""
---

<p>In this article we will learn how to use JACKSON api in a jersey based rest web services project in java. Jersey uses Jackson to convert object to / form JSON. In this tutorial, we show you how to convert a “Track” object into JSON format, and return it back to user.<br></p>



## Tools used



<blockquote class="wp-block-quote"><p>Maven<br>JDK 1.8 (even 1.6 would work fine)<br>Eclipse/IntelliJ(you can use whichever you are comfortable with)<br>Tomcat Server 8</p></blockquote>



## These steps are followed in this tutorial,



## it's Damn Easy !



<p><strong>Step 1</strong>: create a java web project in eclipse and convert it to maven project.<br><strong>Step 2</strong>: add jersey jackson dependency in pom.xml and update the project.<br><strong>Step 3</strong>: create an API class.<br><strong>Step 4</strong>: in the web.xml add the servlet and servlet mapping.<br><strong>Step 5</strong>: Just run the project,&nbsp;<strong>Hurray !</strong><br></p>



## POM Dependencies



<pre class="wp-block-preformatted">&lt;properties&gt;
    &lt;jersey2.version&gt;2.28&lt;/jersey2.version&gt;
    &lt;jaxrs.version&gt;2.0.1&lt;/jaxrs.version&gt;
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
      &lt;dependency&gt;
          &lt;groupId&gt;org.glassfish.jersey.inject&lt;/groupId&gt;
          &lt;artifactId&gt;jersey-hk2&lt;/artifactId&gt;
          &lt;version&gt;2.28&lt;/version&gt;
      &lt;/dependency&gt;

      &lt;!-- https://mvnrepository.com/artifact/org.glassfish.jersey.media/
        jersey-media-json-jackson --&gt;
      &lt;dependency&gt;
        &lt;groupId&gt;org.glassfish.jersey.media&lt;/groupId&gt;
        &lt;artifactId&gt;jersey-media-json-jackson&lt;/artifactId&gt;
        &lt;version&gt;2.28&lt;/version&gt;
      &lt;/dependency&gt;
&lt;/dependencies&gt;
  </pre>



<p>Note: What happens when you do not add jersey-media-json-jackson jar in pom.xml ? The API when hit returns a SEVERE exception:<br><code>SEVERE: MessageBodyWriter not found for media type=application/json, type=class com.programmertoday.restjersey.model.Department, genericType=class com.programmertoday.restjersey.model.Department.</code><br>Because the resource is trying to produce an object of type json, but it does not find any convertor which converts Object into a json, hence adding the above jackson jar resolves this issue.<br></p>



## 1. API code



<pre class="wp-block-preformatted">package com.programmertoday.restjersey.api;

import javax.ws.rs.GET;
import javax.ws.rs.Path;

@Path("/api")
public class JerseyResource {

  @GET
  @Path("/department")
  @Produces(MediaType.APPLICATION_JSON)
    public Department getDepartment()
    {
          return new Department("IT","Information Technology");
    }
}
   </pre>



## 2. Model Class



<pre class="wp-block-preformatted">package com.programmertoday.restjersey.model;

public class Department {

  private String depName;
  private String depCode;

  public Department(String a, String b) {
    this.depCode = a;
    this.depName = b;
  }

  public String getDepName() {
    return depName;
  }

  public void setDepName(String depName) {
    this.depName = depName;
  }

  public String getDepCode() {
    return depCode;
  }

  public void setDepCode(String depCode) {
    this.depCode = depCode;
  }
}
    </pre>



## 3. Web.xml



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



<p>http://localhost:8080/RESTful_Project/rest/api/department</p>



<pre class="wp-block-preformatted">{"depName":"Information Technology","depCode":"IT"}
</pre>



## Summary



<p>In this article we learnt how to create a simple Jersey based REST API with JACKSON, which leverages us to convert the model class to JSON on the fly. There is no need to write a JSON Array explicitly for this. It's Super simple and easy !.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
