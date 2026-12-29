---
title: "Design Patterns for application development"
slug: "design-patterns-for-application-development"
date: "2020-05-12 12:18:52"
category: "blog"
categoryName: "Blog"
tags: ["Design Patterns for application development", "Design Patterns", "How do you find a right design pattern ?", "Types of Design Patterns"]
excerpt: ""
---

<p>Design patterns for application development are programming language independent strategies for solving a common problem. It means a design pattern represents an idea, not a particular implementation. By using design patterns you can make your code more flexible, maintainable and reusable.</p>



<p>The concept of design patterns in software development was originally presented in the 1994 book Design Patterns: Elements of Reusable Object-Oriented Software. The book was written by four authors who are now known collectively as the “Gang of Four”.</p>



<p>A design pattern provides a general reusable solution for the common problems occurs in software design.</p>



<p>It’s not mandatory to implement design patterns in your project always.</p>



<p>However, the lack of applying successful patterns will surely be visible as the effect of increased development time/effort/cost/bugs/rework and the inability to easily adapt to changing customer requirements.</p>



## So How do you find a right design pattern ?



<p>To find out which pattern to use. You just have to try to understand the design patterns and it’s purposes. Only then you will be able to pick the right one.</p>



## Types of Design Patterns



<p>Three major types of design patterns for application development.</p>



<pre class="wp-block-preformatted"><strong>1.</strong> <strong>Creational Patterns</strong>
<strong>2. Structural Patterns</strong>
<strong>3. Behavioral Patterns</strong></pre>



## 1. Creational Design Patterns



<p>Creational design pattern is about class instantiation or in other words object creation.</p>



<p>Further there are different types of creational design pattern:</p>



<ul><li>Factory Method</li><li>Abstract Factory</li><li>Prototype</li><li>Singleton</li><li>Builder</li><li>Object Pool</li></ul>



## 2. Structural Design Patterns



<p>This pattern is about organizing different classes and objects to form some other functionality. Structural class-creation patterns use inheritance to compose interfaces.</p>



<p>Some Structural design patterns are :</p>



<ul><li>Adapter</li><li>Bridge</li><li>Composite</li><li>Decorator</li><li>Flyweight</li><li>Facade</li><li>Private Class Data</li><li>Proxy</li></ul>



## 3. Behavioral Design Patterns



<p>These patterns are about identifying communication pattern between different objects and realize these patterns. These patterns are most specifically<br>concerned with communication between objects.</p>



<p>Some examples are :</p>



<ul><li>Chain of responsibility</li><li>Command</li><li>Interpreter</li><li>Iterator</li><li>Mediator</li><li>Null Object</li><li>Observer</li><li>State</li><li>Strategy</li><li>Memento</li><li>Visitor</li><li>Template method</li></ul>



## Five(5) Most important design patterns



### 1. Singleton



<p>This pattern Ensure a class has only one instance, and provide a global point of access to it.</p>



<p>Scenario: Where application needs only one instance of an object. In addition to it, lazy initialization and global access are necessary.</p>



<p>There are several examples of singleton object where only a single instance of a class should exist such as caches, thread pools, db connection pools and registries.</p>



<p><strong>How to make a class Singleton?</strong></p>



<ol><li>Define a private static attribute in the "single instance" class.</li><li>Define a public static method/function in the class - this is to be used by clients to access the object outside this class.</li><li>Do "lazy initialization" of object (i.e create object on first use) in the accessor function.</li><li>Define all constructors to be protected or private.</li></ol>



### 2. Factory Method



<p>In Factory Pattern you can define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses. </p>



<p>The new operator is used to instantiate a class.</p>



<p>We should not prefer using new keyword to instantiate a class object every time as it also makes the code tightly coupled with that particular class.<br>To accomplish this, in Factory method objects are created by calling a factory method instead of calling a constructor.</p>



### 3. Observer



<p>This pattern defines a on-to-many dependency between object, such that when one object changes its state the other dependant objects are notified.</p>



<p>Model the independent functionality with a "subject" abstraction.</p>



<p>Model the dependent functionality with an "observer" hierarchy.</p>



<p>The Subject broadcasts events to all registered Observers.</p>



<p>The Subject may "push" information at the Observers, or, the Observers may "pull" the information they need from the Subject.</p>



<p>The pattern consists of two actors, the observer who is interested in the updates and the subject who generates the updates.</p>



<p>For Example: when you subscribe to a news feed from a social media website, whenever there is a new post the subscribers would see the new post.</p>



### 4. Builder



<p>As the name suggests the builder pattern is used to build objects.</p>



<p>Sometimes the object creation can get complex, one object can have multiple sub-objects, To separate the construction of a complex object from its representation so that the same construction process can create different representations.</p>



<p>The builder pattern might seem similar to the ‘abstract factory’ design pattern but one difference is that the builder pattern creates an object step by step whereas the abstract factory pattern returns the object in one go.</p>



### 5. Adapter



<p>This design pattern allows incompatible classes to work together by converting the interface of one class into another. Adapter lets classes work together that couldn't otherwise because of incompatible interfaces.</p>



<p>Adapter is meant to change the interface of an existing object.<br>Facade defines a new interface, whereas Adapter reuses an old interface. Remember that Adapter makes two existing interfaces work together as opposed to defining an entirely new one.</p>



<p>For example : If you have two applications, with one producing out output in XML format whereas the other requiring JSON as input, then you’ll need an adapter between the two to make them work seamlessly.</p>



## Summary



<p>In this article, we learnt about Design patterns for application development and its importance, we also saw 3 different categories of design patterns and finally had a look at 5 basic and important design patterns.</p>



<p>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
