---
title: "Spring Tutorial - IOC, Autowiring, Bean Scopes"
slug: "spring-tutorial"
date: "2019-11-08 04:03:14"
type: "page"
---

<p> Spring is a <strong>lightweight application development framework</strong>, it is used to develop java and web based applications. It was developed by Rod Johnson in 2003.<br>It provides integration support with various other frameworks like hibernate, struts, jsf, etc.<br>Spring framework is based on two design principles - IOC(DI) and AOP.<br>1.Where DI is the dependency Injection &amp;<br>2.AOP is the aspect oriented programming.</p>



## Advantages of Spring Framework :



<ul><li><strong>Loose Coupling -</strong>&nbsp;the beans(classes) in the spring applications are loosely coupled because of dependency injection.</li><li><strong>Provided Templates -</strong>&nbsp;Spring framework provides templates for various other frameworks to integrate, for example : hibernate template, jdbc template, etc.</li><li><strong>Ease in Test -</strong>&nbsp;the concept of dependency injection makes it easier to test the application.</li><li><strong>Other Declarative Support -</strong>&nbsp;It provides declarative support for transaction management.</li></ul>



## Why not talk about Beans first ? before we move on ..



<hr class="wp-block-separator"/>



<p>Beans are the objects which form the backbone of the application that are managed by the IOC containers in spring. Beans are created with the help of configuration metadata which we provide to spring in the form of xml configurations or annotations these days. With the help of this config metadata , containers get to know about the following :</p>



<ul><li>How to create a bean</li><li>Bean's lifecycle</li><li>And its dependencies</li></ul>



## Bean Scope



<hr class="wp-block-separator"/>



<p>Spring Framework supports the following five scopes:</p>



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>Scope</th><th>Description</th></tr></thead><tbody><tr><td>1</td><td>singleton</td><td>This scope restricts the IOC container to create and manage only one instance per container, i.e one object instance of a bean per container.</td></tr><tr><td>2</td><td>prototype</td><td>This scopes a single bean definition to have any number of object instances per container.</td></tr><tr><td>3</td><td>request</td><td>Only valid in the context of a web-aware Spring ApplicationContext, this scopes a bean definition to an http request.</td></tr><tr><td>4</td><td>session</td><td>Only valid in the context of a web-aware Spring ApplicationContext, this scopes a bean definition to an http session.</td></tr><tr><td>5</td><td>global-session</td><td>Only valid in the context of a web-aware Spring ApplicationContext, this scopes a bean definition to a global http session.</td></tr></tbody></table></figure>



## IOC - Inversion of Control in spring



<hr class="wp-block-separator"/>



<p>It is a design pattern when help spring manage the dependencies on its own rather than user creating objects everytime using new keyword. The IoC container is responsible to instantiate, configure and assemble the objects. This design pattern is implemented using a technique called Dependency Injection</p>



<p>Spring provides two types of containers :<br>1. BeanFactory<br>2. ApplicationContext<br></p>



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>BeanFactory</th><th>ApplicationContext</th></tr></thead><tbody><tr><td>1</td><td>It provides basic support for Dependency Injection</td><td>It provides some additional functionalities like resolve textual messages from properties file, has simple integration with Spring AOP, event propagation, etc..</td></tr><tr><td>2</td><td>Interface : org.springframework.beans.factory.BeanFactory</td><td>Interface : org.springframework.context.ApplicationContext</td></tr><tr><td>3</td><td>Though Bean Factory has less features compared to the ApplicationContext but is lightweight which makes it useful for small applications which are mobile based or in applets.</td><td>It has an advantage over BeanFactory and hence also advisable to use.</td></tr></tbody></table></figure>



<p></p>



## Autowiring in Spring &amp; its 5 types



<hr class="wp-block-separator"/>



<p>Dependency injection is also achieved using autowire feature which enables you to inject the objec dependency implicitly. Internally it uses setter or constructor injection but its doesn't work with injecting primitive and string values, works only for reference.<br></p>



<p><strong>Advantages of autowiring:</strong><br>Less code to write as compared to manually using CI and SI(explicit way of doing injection)</p>



<p><strong>Drawbacks of autowiring :&nbsp;</strong>Disadvantages<br>works only for reference and not for primitive and string values<br></p>



<p><strong>Ways of Autowiring</strong></p>



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>Mode</th><th>Description</th></tr></thead><tbody><tr><td>1</td><td>no</td><td>It is default autowiring mode. It means no autowiring by default.</td></tr><tr><td>2</td><td>byName</td><td>The byName mode injects the object dependency according to name of the bean. In such case, property name and bean name must be same. It internally calls setter method.</td></tr><tr><td>3</td><td>byType</td><td>The byType mode injects the object dependency according to type. So property name and bean name can be different. It internally calls setter method.</td></tr><tr><td>4</td><td>constructor</td><td>The constructor mode injects the dependency by calling the constructor of the class. It calls the constructor having large number of parameters.</td></tr></tbody></table></figure>



## Summary



<p>In this tutorial we learnt about Spring Inversion of Control, Autowiring, and the Bean scopes.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
