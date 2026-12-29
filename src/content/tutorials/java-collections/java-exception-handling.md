---
title: "Java - Exception Handling"
slug: "java-exception-handling"
date: "2019-12-13 18:33:32"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Java Exception Handling"]
excerpt: ""
---

<p>It is a resizable array or a dynamic array. It uses this dynamic array mechanism to store its elements. ArrayList class is found in the java.util package in java.</p>



<p>There are two types of errors:</p>



<ol><li>Compile time errors</li><li>Runtime errors</li></ol>



<p><strong>Compile time errors</strong>&nbsp;: Often categorized as syntax(when syntax is not correct) and semantic(when syntax is correct but the usage is not) errors.</p>



<p>Example&nbsp;-</p>



<p>syntax error : when you write floa a; instead of float a; or</p>



<p>semantic error : when you declare a variable float a; again after few lines, float a;</p>



<p><strong>Runtime errors</strong>&nbsp;: Also called as Exception errors. Exception is an unexpected event that disrupts the normal flow of execution of a program.</p>



<p>Example&nbsp;- ArithmeticException, NullPointerException, NumberFormatException, ArrayIndexOutOfBoundsException</p>



<p>Arising of exceptions is something which is not in developers control.<br></p>



## Why do we need to Handle Exceptions ?



<p><code>In Real world life scenario</code>&nbsp;consider a case when you have made an application which has a User Interface and it connects to a database and database goes down because of maintenance or is locked because of some failure.</p>



<p><code>How will a user/customer come to know</code>&nbsp;that there is an issue with the database, will you throw an error on there face ? or catch this database exception and handle it gracefully showing proper message to the user.</p>



<p><strong>So if you don't wanna let your user/customer run away from your application&nbsp;</strong>by seeing the technical errors which they do not understand we&nbsp;<code>handle the exceptions gracefully</code>&nbsp;by catching these exceptions and return meaningful messages to the user/customer of the downtime or anything like that&nbsp;<code>OR</code>&nbsp;a better way for this example is to switch to a backup database in case the main database is not responding/throwing error.<br></p>



## How to Handle Exceptions ?



<p>To handle a situation like in above scenario, we try to write a code which can handle this kind of exception. In this example of database failure we write a code to switch to another backup database so that our application is up and running without any interuption.</p>



<p>It can be written in an "if else block" as well&nbsp;<code>BUT</code>&nbsp;what if there is some other database exception which you did not forsee or cover in your code,&nbsp;<code>what do you do then ?</code>&nbsp;For this reason we need an Exception Handler.</p>



<p>Java and many other languages provides Exception Handling classes/frameworks which can handle it gracefully.<br></p>



## Try Catch finally Block



<p><strong>Try block</strong>&nbsp;: Program statements that you think can raise exceptions are contained within a try block.</p>



<p><strong>Catch block</strong>&nbsp;: Write the code to handle exception in graceful manner.</p>



<p><strong>Finally block</strong>&nbsp;: Write the code which you want should execute at any cost no matter exception is raised or not.<br>Example : closing session/database/file connection after execution of program.</p>



<p><strong>Syntax of writing try-catch-finally block</strong></p>



<pre class="wp-block-preformatted">try{
    //Code where you expect an exception would occur
  }
catch (exceptiontype name){
    //Code to handle the exception if it occurs
  }
finally{
    // example : connection.close();
  }
</pre>



<p><strong>Actual Example :</strong></p>



<pre class="wp-block-preformatted">public static void main(String[] args) {
    int a=0;
    int b=10;
    System.out.println("before dividing");
    try {
      System.out.println(b/a);
    }
    catch(ArithmeticException e) {
      e.printStackTrace();
    }
    System.out.println("after dividing");
}
</pre>



<p><strong>OUTPUT</strong></p>



<pre class="wp-block-preformatted">    
before dividing
java.lang.ArithmeticException: / by zero
  at com.test.exceptions.TestExceptions.main(TestExceptions.java:10)
after dividing    
</pre>



<p><strong>Example : with finally block</strong></p>



<pre class="wp-block-preformatted">public static void main(String[] args) {
    int a=0;
    int b=10;
    System.out.println("before dividing");
    try {
    System.out.println(b/a);
    }
    catch(ArithmeticException e) {
      e.printStackTrace();
    }
    finally {
      System.out.println("after dividing finally block");
    }
}
</pre>



<p><strong>OUTPUT</strong></p>



<pre class="wp-block-preformatted">before dividing
java.lang.ArithmeticException: / by zero
at com.test.exceptions.TestExceptions.main(TestExceptions.java:10)
after dividing finally block   
</pre>



## Hierarchy of ArrayList class



<p>Diagram comes here<br></p>



## Java Exception Keywords



<p>Java exception handling is managed via five keywords: try, catch, throw, throws, and finally.</p>



<p>System-generated exceptions are automatically thrown by the Java run-time system. To manually throw an exception, use the keyword throw. Any exception that is thrown out of a method must be specified as such by a throws clause.<br></p>



## Difference between Checked and Unchecked Exceptions



<p>In java there are 2 types of exceptions.</p>



<ul><li>Checked Exceptions</li><li>Unchecked Exceptions</li></ul>



<figure class="wp-block-table"><table class=""><tbody><tr><th>S.No</th><th>Checked</th><th>Unchecked</th></tr><tr><td>1</td><td>Checked exceptions are the exceptions which are checked at compile time.</td><td>Unchecked are the exceptions that are not checked at compiled time.</td></tr><tr><td>2</td><td>IOExceptions class is compile time.</td><td>In Java exceptions under Error and RuntimeException classes are unchecked exceptions, everything else under throwable is checked.</td></tr></tbody></table></figure>



## Summary



<p>So here we are, we hope now you are confident and know how to use Exceptions in java.</p>



<p>We tried our best to simplify the explanation, if you feel any difference or you need help in understanding any such thing, then feel free to contact us through email and subscribe to ProgrammerToday.</p>



<hr class="wp-block-separator is-style-dots"/>
