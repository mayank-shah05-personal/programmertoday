---
title: "Throws keyword in java with Example"
slug: "throws-keyword-in-java-with-example"
date: "2019-12-14 07:41:42"
category: "java-exceptions"
categoryName: "java-exceptions"
tags: ["Throws keyword in java with Example", "Check exception propagation using throws keyword", "Why do we need throws ?"]
excerpt: ""
---

<p>Throws keyword is&nbsp;<code>used</code>&nbsp;for exception handling without try &amp; catch block. It specifies the exceptions that a method can throw to the caller and does not handle itself. It is used to declare an exception, it tells the programmer that an exception may occur hence&nbsp;<code>warning</code>&nbsp;the programmer to also write exception handling mechanism to catch the exception.</p>



<p>It is usually used to&nbsp;<code>throw checked exceptions</code>&nbsp;and not unchecked ones. As unchecked exceptions can be controlled and exception handling mechanism can be used to catch it, so now the checked exceptions can be propagated/forwarded to another calling method.</p>



<p>You can throw multiple exceptions from a single method by seperating them using comma.<br></p>



## Example : Check exception propagation using throws keyword



<pre class="wp-block-preformatted">    
import java.io.IOException;

public class ThrowsException {

  static void testMethod(int num) throws IOException, ClassNotFoundException {
    if (num == 1)
      throw new IOException("** IOException Occurred here **");
    else
      throw new ClassNotFoundException("** ClassNotFoundException **");
  }

  public static void main(String[] args) {

    try {
      testMethod(1);
    } catch (Exception ex) {
      System.out.println(ex);
    }

  }

}
</pre>



<p>OUTPUT</p>



<pre class="wp-block-preformatted">** IOException Occurred here **
</pre>



## Important : Why do we need throws ?



<p><strong>Why do we need throws when we can handle exceptions using try catch block ?</strong></p>



<p>This is a valid question right ?</p>



<p>We need it for 2 important reasons :</p>



<ul><li>In a scenarios where you have to handle multiple exceptions in various methods, it becomes very tedious to write try catch block in all the methods, so here comes throws into picture, we use throws in the method definition of various methods but catch them in one of the calling method.</li><li>Another advantage is that you will be forced to handle all the exceptions which is a good practice otherwise you will get compilation errors.</li></ul>



## Summary



<p>So here we are, we hope now you are confident and know how to use throws keyword in Exceptions in java.</p>



<p>We tried our best to simplify the explanation, if you feel any difference or you need help in understanding any such thing, then feel free to contact us through email and subscribe to ProgrammerToday.</p>



<hr class="wp-block-separator is-style-dots"/>
