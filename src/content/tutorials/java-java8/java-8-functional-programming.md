---
title: "Java 8 - Functional Programming"
slug: "java-8-functional-programming"
date: "2019-02-06 07:57:00"
category: "java-java8"
categoryName: "java-java8"
tags: ["Java 8 Functional Programming"]
excerpt: ""
---

<p>Functional programming contains the following key concepts:</p>



<ul><li>Functions as first class objects</li><li>Pure functions</li><li>Higher order functions</li></ul>



<p>Pure functional programming has a set of rules to follow too:</p>



<ul><li>No state</li><li>No side effects</li><li>Immutable variables</li><li>Favour recursion over looping</li></ul>



<p>All the rules may not be applied at all times but you can still benefit by functional programming<br></p>



## Higher Order Functions



<p>A function is a higher order function if at least one of the following conditions are met:<br>1. The function takes one or more functions as parameters.<br>2. The function returns another function as result.</p>



<pre class="wp-block-preformatted">      
public class HigherOrderFunctionClass {

  public &lt;T&gt; TestFactory&lt;T&gt; createTestFactory
    (IProducer&lt;T&gt; prod, IConfigurator&lt;T&gt; config) {
      
      return () -&gt; {
          T obj = prod.produce();
          config.configure(obj);
          return obj;
      }
    }
  }
      &gt;
    </pre>



## Functional Interfaces



<p>A functional interface in Java is an interface that only has one abstract method. By an abstract method is meant only one method which is not implemented. An interface can have multiple methods, e.g. default methods and static methods, both with implementations, but as long as the interface only has one method that is not implemented, the interface is considered a functional interface.</p>



<p><strong>Example of a functional interface:</strong></p>



<pre class="wp-block-preformatted">      
public interface MyInterface {
    public void run();
}
      
      </pre>



<p>Here is <strong>another example</strong> of a functional interface with a default method and a static method too:</p>



<pre class="wp-block-preformatted">      
public interface MyInterface2 {
    public void run();

    public default void doIt() {
        System.out.println("doing it");
    }

    public static void doItStatically() {
        System.out.println("doing it statically");
    }
}
        
      </pre>



<p>Notice the two methods with implementations. This is still a functional interface, because only run() is not implemented (abstract). However, if there were more methods without implementation, the interface would no longer be a functional interface, and could thus not be implemented by a Java lambda expression.<br></p>



## Summary



<p>In this article we learnt about the Java 8 Functional Programming, Higher Order functions, functional interfaces and its examples.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
