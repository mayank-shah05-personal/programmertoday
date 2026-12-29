---
title: "Spring Boot - Spring data JPA"
slug: "spring-boot-spring-data-jpa"
date: "2020-01-26 18:49:05"
category: "springboot"
categoryName: "SpringBoot"
tags: ["Springboot", "spring data jpa", "spring boot with h2 database"]
excerpt: ""
---

<p>In this tutorial, we will learn how to use Spring Boot with Spring data JPA to save data into an H2 in-memory database and how to also how to query the data.<br></p>



### Final Project Structure : Will look like this



<div class="wp-block-image"><figure class="aligncenter is-resized"><img src="https://lh4.googleusercontent.com/33FysWiwRTpr426eJfjM04Rxl5RcbnJ17Raf_lrmyDN83SSXUXZzLrQQ2G-z-Yfzyd0-Vcu9g5wfsGYuvZLZ8DRodUGd-IuJBK6xbYEh3ce14pvPB2r5x4fpRmKnEfylcyqEarqf" alt="" width="438" height="623"/></figure></div>



## 1. Add Maven Dependency Or use <a href="https://start.spring.io/">Spring Initializr</a>



<p>Add the 2 dependencies (spring data jpa and h2 in-memory database) and generate the project if using spring initializr Or you can also add them directly to spring boot pom.<br></p>



<figure class="wp-block-image"><img src="https://lh6.googleusercontent.com/O8lOBPdjzgmqKGGk6XsoR-d8nP0sLEugQq_mCPW88VrljwNNp3ujt8gWIPTeOjqfnn_9ViiD6z2e1PWGG9m1BST83tGIsZoX9y_zdFoXzwqXcTVipXHiqQGBz2SipaFzqGWvxPtx" alt=""/></figure>



<p>Also add an embedded server like <strong>tomcat </strong>for the application to run, you must add a <strong>Spring Web dependency</strong> for adding tomcat in the application Or just type tomcat in spring initializr website.</p>



<p>So the pom.xml file will look like this.</p>



```java
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent>
     <groupId>org.springframework.boot</groupId>
     <artifactId>spring-boot-starter-parent</artifactId>
     <version>2.2.4.RELEASE</version>
     <relativePath/> <!-- lookup parent from repository -->
  </parent>
  <groupId>com.programmertoday</groupId>
  <artifactId>spring-boot-data</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <name>spring-boot-data</name>
  <description>Demo project for Spring Boot</description>

  <properties>
     <java.version>1.8</java.version>
  </properties>

  <dependencies>
     <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
     </dependency>
     <dependency>
        <groupId>com.h2database</groupId>
        <artifactId>h2</artifactId>
        <scope>runtime</scope>
     </dependency>
     <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
     </dependency>
     <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
        <exclusions>
           <exclusion>
              <groupId>org.junit.vintage</groupId>
              <artifactId>junit-vintage-engine</artifactId>
           </exclusion>
        </exclusions>
     </dependency>
  </dependencies>

  <build>
     <plugins>
        <plugin>
           <groupId>org.springframework.boot</groupId>
           <artifactId>spring-boot-maven-plugin</artifactId>
        </plugin>
     </plugins>
  </build>

</project>
```



## 2. Create : Spring Data Entity



<p>Create an entity called Employee.class</p>



```java
package com.programmertoday.entities;

import javax.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "Employee")
public class Employee implements Serializable {

   private static final long serialVersionUID = -1798070786993154676L;

   @Id
   private Integer id;

   @Column(name="name")
   private String name;

   @Column(name="address")
   private String address;

   public int getId() {
       return id;
   }

   public void setId(int id) {
       this.id = id;
   }

   public String getName() {
       return name;
   }

   public void setName(String name) {
       this.name = name;
   }

   public String getAddress() {
       return address;
   }

   public void setAddress(String address) {
       this.address = address;
   }

}
```



## 3. Spring Data Repository



<p>Create a Spring Data Repository <strong>Interface </strong>like below and go to the next step.</p>



<p>Here we created a Repository which Spring Data JPA has provided and extend a CrudRepository which provides us some boilerplate code and functionalities which helps us interact with the database just like a normal JPA or Hibernate would do.</p>



```java
package com.programmertoday.repositories;

import com.programmertoday.entities.Employee;
import org.springframework.data.repository.CrudRepository;

public interface EmployeeRepository extends CrudRepository<Employee,Integer> {
}
```



## 4. Connection with H2 in-memory database



<p>Just add the below 2 properties for h2 db:</p>



<p><code><strong>spring.h2.console.enabled</strong>=<strong>true</strong><br><strong>spring.h2.console.path</strong>=<strong>/h2</strong> </code></p>



<p>Also, Just For Testing Create two sample .sql scripts to create an Employee table and insert 2 records into that table on application load or startup.</p>



<p>Create 2 scripts as shown in the snapshot below:</p>



<figure class="wp-block-image"><img src="https://lh3.googleusercontent.com/MEVx3x7Tj9ZhDzTWvAKMS6F2FQm7koZkM1KsGiAnV6UMe367H5iBU856Ek2hybzgoaSCw85yM_BTz3uMsAyOP8EqNKANnjWEvfiJLnwZjzQtL9iS1_RCKWmrr2p6cEaAScyvwLyx" alt=""/></figure>



<p><strong>Script.sql</strong></p>



<p><code><strong>Drop table </strong>if <strong>exists </strong>Employee;<br><strong>Create table </strong>(id number , string name, string address);</code> </p>



<p><strong>Data.sql</strong></p>



<p><code><strong>insert into </strong>Employee (id,name,address) <strong>values </strong>(1,<strong>'John'</strong>,<strong>'US'</strong>);<br><strong>insert into </strong>Employee (id,name,address) <strong>values </strong>(2,<strong>'Mak'</strong>,<strong>'UK'</strong>); </code></p>



## 5. Run Main method - @SpringBootApplication



<p>Now just open the main class and run it.</p>



<p class="has-medium-font-size">Voila !&nbsp;</p>



<p>Your SpringBoot Spring Data JPA application is up and running @ &lt;localhost:port&gt;</p>



<p><code>Default port will be 8080 [ example : localhost:8080 ]</code></p>



<p><code>When you run the main class of SpringBootApplication, you see the below log in the console which also tells you that the h2 in-memory data base is up and runnning at url “localhost:port/h2”</code></p>



<p>2020-01-26 21:11:55.948&nbsp; INFO 22204 --- [         &nbsp; main] o.s.b.a.h2.H2ConsoleAutoConfiguration&nbsp; &nbsp; : H2 console available at '/h2'. Database available at 'jdbc:h2:mem:testdb'<br></p>



## Summary



<p>In this tutorial, we learnt about Spring boot capabilities with Spring DATA JPA as a JPA framework. We connected with H2 in-memory database to save/persist data into the database and it’s easy to test.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
