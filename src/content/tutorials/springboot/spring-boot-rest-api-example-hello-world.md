---
title: "Spring boot rest api example - hello world"
slug: "spring-boot-rest-api-example-hello-world"
date: "2019-12-11 18:55:57"
category: "springboot"
categoryName: "SpringBoot"
tags: ["Springboot", "springboot rest api hello world example", "spring boot initializr"]
excerpt: ""
---

<p>In this section We will learn to create a spring boot hello world rest api based application just by following&nbsp;<em><strong>5 simple steps</strong></em>.<br></p>



## Here we GO !



## Step 1 : Open Spring Initializr



<p>Open Spring Initializr and create a spring boot rest project like below snapshot. Add the REST dependency and generate the project.</p>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/springboot/rest/spring-boot-rest-Initializr.PNG" alt="spring boot initializr"/></figure>



<p><strong>Add maven dependencies</strong>, These are the two dependencies which gets added on generating the above project.</p>



<pre class="wp-block-preformatted">&lt;dependencies&gt;
- &lt;dependency&gt;
    &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
    &lt;artifactId&gt;spring-boot-starter-web&lt;/artifactId&gt;
  &lt;/dependency&gt;
- &lt;dependency&gt;
    &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
    &lt;artifactId&gt;spring-boot-starter-test&lt;/artifactId&gt;
    &lt;scope&gt;test&lt;/scope&gt;
  &lt;/dependency&gt;
&lt;/dependencies&gt;
            </pre>



### Spring Boot REST Controller - make a REST controller



<ul><li><strong>@RestController</strong>&nbsp;Annotation used on the controller class.</li><li><strong>@GetMapping &amp; @PostMapping</strong>&nbsp;used to declare get and post apis.</li><li>Property&nbsp;<strong>consumes</strong>&nbsp;&amp;&nbsp;<strong>produces</strong>&nbsp;used to consume and produce data of different types for example json, xml, html.</li></ul>



## Step 2 : Create Get API



<p>Create a class as below, copy and paste the code in you IDE.</p>



<pre class="wp-block-preformatted">import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api")
public class DepartmentController{

	@GetMapping("/hello")
	public String helloWorld() {

		return "Hello World !";

	}

	@GetMapping(path = "/dept", produces = "application/json")
	public Department getDepartment() {
		
		return new Department("Information Technology", "IT");	
	}	
}
</pre>



## Step 3 : Create Post API



<p>Create a class as below, copy and paste the code in you IDE.</p>



<pre class="wp-block-preformatted">import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api")
public class DepartmentController{

  @PostMapping(path = "/dept", produces = "application/json", 
              consumes = "application/json")
  public String  addDepartment(@RequestBody Department department) {
    
    return department.getDepCode()+"--"+department.getDepName();
    
  } 
}        
</pre>



## Step 4 : main method using @SpringBootApplication



<p>Create a class with main method as below, copy and paste the code in you IDE,<br>key point here is we are using @SpringBootApplication annotation to notify the framework that this is our main springboot class</p>



<pre class="wp-block-preformatted">package com.programmer.actuator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SpringbootprojectApplication {

  public static void main(String[] args) {
    SpringApplication.run(SpringbootprojectApplication.class, args);
  }

}         
</pre>



## Result



<p>You can download a REST client or create your own and test the GET and POST apis as below.<br></p>



### GET API Response -&nbsp;When we hit the GET api see the snapshots below



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/springboot/rest/springboot-GET-API-URL.PNG" alt="spring boot initializr"/></figure>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/springboot/rest/springboot-GET-API-URL-response.PNG" alt="spring boot initializr"/></figure>



### POST API Response -&nbsp;When we hit the POST api see the snapshots below



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/springboot/rest/springboot-POST-API-URL.PNG" alt="spring boot initializr"/></figure>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/springboot/rest/springboot-POST-API-URL-response.PNG" alt="spring boot initializr"/></figure>



## Summary



<p>In this section we learnt how to create a simple REST based project with SPRING BOOT. Hope you enjoyed it !</p>



<hr class="wp-block-separator is-style-dots"/>
