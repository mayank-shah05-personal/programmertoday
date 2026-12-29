---
title: "Spring ResponseEntity, ResponseBody, ResonseStatus"
slug: "spring-responseentity-responsebody-resonsestatus"
date: "2021-01-28 23:36:00"
category: "springboot"
categoryName: "SpringBoot"
tags: ["Spring ResponseEntity", "ResponseBody", "ResonseStatus", "Responseentity", "@Controller + @ResponseBody in spring"]
excerpt: ""
---

<p><strong>ResponseEntity </strong><em>represents an HTTP response, including headers, body, and status</em> in a spring restful API. While @ResponseBody puts the return value into the body of the response of API, <strong>ResponseEntity</strong> also allows us to add headers and status code as well.</p>



<p><strong><span style="text-decoration: underline;">Prerequisite :</span></strong></p>



<p>Let's take a Java Entity Model Class called "Dependant" to be used in this example.</p>



```java
@Entity
@Table(name = "Dependant")
public class Dependant implements Serializable {

    @Id
    private int deptid;

    @Column(name="firstname")
    private String firstname;

    @Column(name="lastname")
    private String lastname;

    // getter, setter methods ...
}
```



## 1. ResponseEntity



<p><strong><span style="text-decoration: underline;">Example</span></strong><br><br>Let's create a simple REST API which returns Dependant class object which we made above, wrapped inside the <strong>ResponseEntity</strong>.</p>



```java
@GetMapping("/dependant/id/{id}")
public <strong>ResponseEntity</strong><Dependant> getDependantbyId(@PathVariable int id){
        
    Dependant dept = new Dependant();
    dept = dependantRepository.findBydeptid(id);
   
    HttpHeaders headers = new HttpHeaders();
    headers.add("Custom-Header", "foo - Department");

    return <strong>ResponseEntity</strong>.status(HttpStatus.OK).headers(headers).body(dept);
}
```



<p>We give ResponseEntity a custom status code, headers, and a body.</p>



<p><strong>OUTPUT</strong></p>



```java
Status : 200 OK

Custom-Header →foo - Department
Content-Type →application/json;charset=UTF-8
Transfer-Encoding →chunked
Date →Tue, 25 Feb 2020 07:48:58 GMT

and body as shown below

{
    "deptid": 1,
    "firstname": "Donald",
    "lastname": "T",
}
```



## 2. @ResponseBody



<p> <span style="text-decoration: underline;"><strong>Example</strong></span><br><br>In this example we try to achieve the same as as ResponseEntity but @ResponseBody only returns the body, in this case only the Dependant class object.</p>



```java
@GetMapping("/dependant/id/{id}")
@<strong>ResponseBody</strong>
public Dependant getDependant2byId(@PathVariable int id){

    Dependant dept = new Dependant();
    dept = dependantRepository.findBydeptid(id);
    
    return dept;
}
```



<p>With <strong>@ResponseBody</strong>, <em>only the body is returned</em>. The headers and status code are provided by Spring.</p>



## 3. @ResponseStatus



<p><strong>@ResponseStatus</strong> marks a method or exception class with the status code and reason message that should be returned. The status code is applied to the HTTP response when the handler method is invoked, or whenever the specified exception is thrown. <br>It overrides status information set by other means, like ResponseEntity or redirect.</p>



<p> <span style="text-decoration: underline;"><strong>Example</strong></span> : Custom Exceptions</p>



```java
@GetMapping("/dependant/id/{id}")
@<strong>ResponseBody</strong>
public Dependant getDependantbyId(@PathVariable int id){

	if(id>10){
		throw new MyCustomException("the id is not in range");
	}
	Dependant dept = new Dependant();
	dept = dependantRepository.findBydeptid(id);

	return dept;
}
	
@<strong>ResponseStatus</strong>(value = HttpStatus.NOT_FOUND, reason = "No such dependant with this id")
public class MyCustomException extends RuntimeException {

    public MyCustomException(String message){
        super(message);
    }
}
```



## Summary



<p>In this article, we looked into ResponseEntity, ResponseBody and ResponseStatus functionalities/annotations. We learnt it by simple examples.<br>Please let us know if you have any questions or concerns related to the topic in the comments section below.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
