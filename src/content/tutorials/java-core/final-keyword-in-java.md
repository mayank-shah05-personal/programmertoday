---
title: "Final Keyword in Java"
slug: "final-keyword-in-java"
date: "2019-12-16 09:30:23"
category: "java-core"
categoryName: "java-core"
tags: ["Final Keyword in Java", "Final", "java"]
excerpt: ""
---

<p>The&nbsp;<strong>Final keyword in Java</strong>&nbsp;allows us to set limitations on accessibility to a code i.e it adds a restriction to access.</p>



<p>The&nbsp;<strong>static keyword</strong>&nbsp;can be used in the following context :</p>



<ol><li>Final Variable : to create constants</li><li>Final Method : to prevent method overriding</li><li>Final Class : to prevent inheritance</li></ol>



## 1. Java final variable



<p>When a variable is declared with final keyword, its value can’t be modified, essentially, a constant. A final variable can be assigned value later, but only once</p>



<p><strong>When to use a final variable :</strong><br>final variables must be used only for the values that we want to remain constant throughout the execution of program.</p>



<p><strong>Example</strong>:</p>



<pre class="wp-block-preformatted">              
public class FinalVariableClass {

    // a final variable direct initialization
    final int NUMBEROFITEMS = 5;

    // a blank final variable
    final int CART_CAPACITY;

    // an another blank final variable
    final int  MINIMUM;

    // a final static variable with direct initialization
    static final String COMPANY_NAME = "ProgrammerToday";

    // a  blank final static  variable
    static final double TEST_CONSTANT;

    // instance initializer block for initializing CART_CAPACITY
    {
        CART_CAPACITY = 10;
    }

    // static initializer block for initializing TEST_CONSTANT
    static{
        TEST_CONSTANT = 1.1;
    }

    // constructor for initializing MINIMUM
    // Note that if there are more than one
    // constructor, you must initialize MINIMUM
    // in them also
    public FinalVariableClass()
    {
        MINIMUM = 1;
    }

public static void main(String args[])
{
// re-assigning final variable will throw compile-time error
COMPANY_NAME = "ProgrammerToday_new";
}

}
</pre>



## 2. Java final method



<p>A Final method cannot be overridden</p>



<p>In a scenario where you feel that you method should not be overridden. So that it does not change your piece of code.</p>



<p><strong>Example</strong>:</p>



<pre class="wp-block-preformatted">class A {
    final void display(){
        System.out.println("display method of parent class");
    }
 }
 
class B extends A{
 
    //'display()' cannot override 'display()' in 'A'; overridden method is final
    void display(){
        System.out.println("display method of child class");
    }
 
 } 
  </pre>



## 3. Java final class



<p>A final class cannot be extended(inherited).</p>



<p>There are 2 uses of making a class final:</p>



<p><strong>Example</strong>:</p>



<p>1. Is to prevent inheritance as the final class cannot be extended. e.g : wrapper classes like Integer, Float etc.</p>



<pre class="wp-block-preformatted">  final class FinalClass {
  }
  
  // The following class is not correct.
  class B extends FinalClass
  {
     // COMPILE-ERROR! Cannot inherit from final 'FinalClass'
  }
  </pre>



<p>2. Is to make the class immutable for example like String.<br></p>



## FAQ , Questions and Answers



### Q1. Can we initialize blank final variable ? If yes, then How ?



<p>Sol. There are two ways to initialize blank final variable:</p>



<ol><li>Using constructor</li><li>Using initialization block</li></ol>



<p>Refer to the example above.</p>



### Q2. Can we declare a constructor as final ?



<p>Sol. No, because it is never inherited.<br></p>



## Summary



<p>In this article we learnt about Java Final Keyword and its various use cases. We saw it can be used as a variable, method and a class.<br>Hope you liked the article !<br></p>



<hr class="wp-block-separator is-style-dots"/>
