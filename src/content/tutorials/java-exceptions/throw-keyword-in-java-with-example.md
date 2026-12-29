---
title: "Throw keyword in java with Example"
slug: "throw-keyword-in-java-with-example"
date: "2019-12-14 07:36:23"
category: "java-exceptions"
categoryName: "java-exceptions"
tags: ["Throw keyword in java with Example"]
excerpt: ""
---

<p>It is used to&nbsp;<code>create a new Exception object</code>&nbsp;and&nbsp;<code>throw it</code>. Using throw keyword you can declare only one Exception at a time.</p>



<p>It is mainly used to&nbsp;<code>throw custom exceptions</code>.</p>



<p>One can also say Throw keyword is used to&nbsp;<code>transfer control</code>&nbsp;from try block to catch block.<br></p>



<p><strong>Syntax :</strong></p>



<pre class="wp-block-preformatted">throw new IOException("cannot open new connection");  
</pre>



## Example : To show throw Exception usage



<pre class="wp-block-preformatted">    
public class TestThrowInException {

  static void validate(Integer salary) {
    
    int gross;
    if (salary == null)
      throw new NullPointerException("not valid");
    else {
      gross = salary + 1000;
    }
    System.out.println("gross salary is :" + gross);
  }

  public static void main(String[] args) {

    try {
      validate(null);
    } catch (Exception e) {
      System.out.println(e);
    }
  }

}
</pre>



<p>OUTPUT</p>



<pre class="wp-block-preformatted">java.lang.NullPointerException: not valid
</pre>



## Summary



<p>So here we are, we hope now you are confident and know how to use throw keyword in Exceptions in java.</p>



<p>We tried our best to simplify the explanation, if you feel any difference or you need help in understanding any such thing, then feel free to contact us through email and subscribe to ProgrammerToday.</p>



<hr class="wp-block-separator is-style-dots"/>
