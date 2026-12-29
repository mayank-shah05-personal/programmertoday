---
title: "Java - Custom Exceptions in java"
slug: "java-custom-exceptions-in-java"
date: "2019-12-13 18:57:06"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Custom Exceptions in java"]
excerpt: ""
---

<p>In java you have already seen some predefined classes such as NullPointerException, ArithmeticException these exceptions get triggered on certain defined conditions within their class.&nbsp;<code>Meaning ?</code>&nbsp;when there is a null value being computed or being used java throws an exception at run time and these can be caught using catch block.</p>



<p>Similarly in java you can create custom exceptions also called user defined exceptions.</p>



<p>You can&nbsp;<code>create your own custom exceptions</code>&nbsp;which can be triggered on your defined conditions using throw keyword.<br></p>



## Usage : Why to create Custom Exception at all ?



<p>Sometimes you need an exception to be handled based on your set of conditions and rules in the code, in such cases you create your own custom exceptions.<br></p>



## Simple ! So How to create Custom Exception ?



<p>Below we will create a custom exception class called MyCustomException</p>



<pre class="wp-block-preformatted">    
public class TestException{

public static void main(String args[]){
    try{
      int a=11;
      if (a&gt;10) {
            throw new MyCustomException(a); //used throw keyword to throw Exception
      }
    }
    catch(MyCustomException e){
      System.out.println(e) ;
    }
  }

}
class MyCustomException extends Exception{

    int b;

    public MyCustomException(int a) {
      b=a;
    }

    public String toString() {
      return "The number "+b+" is out of range";
    }
}       
</pre>



<p><strong>OUTPUT</strong></p>



<pre class="wp-block-preformatted">The number 11 is out of range
</pre>



## Summary



<p>So here we are, we hope now you are confident and know how to create custom Exceptions in java.</p>



<p>We tried our best to simplify the explanation, if you feel any difference or you need help in understanding any such thing, then feel free to contact us through email and subscribe to ProgrammerToday.</p>



<hr class="wp-block-separator is-style-dots"/>
