---
title: "Difference between Abstract Class and Interface in Java"
slug: "difference-between-abstract-class-and-interface-in-java"
date: "2019-12-15 10:41:00"
category: "java-core"
categoryName: "java-core"
tags: ["Difference between Abstract Class and Interface in Java"]
excerpt: ""
---

<p>The Difference between Abstract Class and Interface is as follows:<br></p>



<figure class="wp-block-table"><table class=""><tbody><tr><th>Topic</th><th>Abstract Class</th><th>Interface</th></tr><tr><td>Method Type</td><td>Abstract class can have abstract and non-abstract methods.</td><td>Interface could have only abstract methods upto java 7, but later from java 8 it can also have default and static methods.</td></tr><tr><td>Variables Type</td><td>Abstract class can have final, non-final, static and non-static variables.</td><td>Interface has only static and final variables.</td></tr><tr><td>Final Variables</td><td>An abstract class may contain non-final variables.</td><td>Variables declared in a Java interface are by default final.</td></tr><tr><td>Inheritance/Abstraction</td><td>abstract class can be extended using keyword “extends”.</td><td>A Java interface can be implemented using keyword “implements”.</td></tr><tr><td>Multiple implementation</td><td>an abstract class can extend another Java class and implement multiple Java interfaces.</td><td>An interface can extend another Java interface only.</td></tr><tr><td>Accessibility of Data members</td><td>An abstract class can have class members like private, protected, etc.</td><td>Members of a Java interface are public by default.</td></tr><tr><td>Limit of Extensions</td><td>It can extend only one class or one abstract class at a time.</td><td>It can extend any number of interfaces.</td></tr><tr><td>Constructor or destructors</td><td>An abstract class can declare constructors and destructors.</td><td>An interface cannot declare constructors or destructors.</td></tr><tr><td>Example</td><td>public abstract class Shape{
  public abstract void draw();
  }                     <br></td><td>public interface Drawable{
  void draw();
  }                     <br></td></tr></tbody></table></figure>



## Most Important Question : When to use what?



<p style="font-size:18px"><strong>Use Abstract Class when :</strong></p>



<ul><li>There is some part of functionality which seems to be common for other related classes, then you can put these lines of code within abstract class and this abstract class should be extended by all these related classes.</li><li>Abstract class allows code reusability.</li></ul>



<p style="font-size:18px"><strong>Use Interface when :</strong></p>



<ul><li>You need total abstraction, All methods declared within an interface must be implemented by the class(es) that implements this interface.</li><li>Allows you to separate the definition of a method from the inheritance hierarchy.</li></ul>



## Summary



<p>In this article we learnt about the difference between Abstract Class and Interface in java.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
