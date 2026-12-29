---
title: "final vs finally vs finalize"
slug: "final-vs-finally-vs-finalize"
date: "2019-12-14 07:50:30"
category: "java-exceptions"
categoryName: "java-exceptions"
tags: ["Difference between final finally finalize keywords", "final vs finally vs finalize"]
excerpt: ""
---

### Difference between final, finally &amp; finalize keywords in java is :



<figure class="wp-block-table"><table class=""><tbody><tr><th>S.No</th><th>final</th><th>finally</th><th>finalize</th></tr><tr><td>1</td><td>Final is used to apply restrictions on class, method and variable. Final class can't be inherited, final method can't be overridden and final variable value can't be changed.</td><td>Finally is used to place important code, it will be executed whether exception is handled or not.</td><td>Finalize is used to perform clean up processing just before object is garbage collected.</td></tr><tr><td>2</td><td>Final is a keyword.</td><td>Finally is a block.</td><td>Finalize is a method.</td></tr></tbody></table></figure>



### Examples :



<p><strong>1. Final keyword</strong>&nbsp;:</p>



<pre class="wp-block-preformatted">      
class FinalKeywordExample {
  public static void main(String[] args) {
    final int x = 10;
    x = 20;// Compile Time Error
  }
}
  </pre>



<p><strong>2. Finally block</strong>&nbsp;:</p>



<pre class="wp-block-preformatted">    
class FinallyKeywordExample {
  public static void main(String[] args) {
    try {
      int x = 30;
    } catch (Exception e) {
      System.out.println(e);
    } finally {
      System.out.println("finally block is executed"); // this gets printed
    }
  }
}
</pre>



<p><strong>3. Finalize method</strong>&nbsp;:</p>



<pre class="wp-block-preformatted">    
class FinalizeKeywordExample {
  public void finalize() {
    System.out.println("finalize called");
  }

  public static void main(String[] args) {
    FinalizeKeywordExample f1 = new FinalizeKeywordExample();
    FinalizeKeywordExample f2 = new FinalizeKeywordExample();
    f1 = null;
    f2 = null;
    System.gc();
  }
}
</pre>



## Summary



<p>So here we are, we hope now you got to know difference between final, finally and finalize keyword in java.</p>



<p>We tried our best to simplify the explanation, if you feel any difference or you need help in understanding any such thing, then feel free to contact us through email and subscribe to ProgrammerToday.</p>



<hr class="wp-block-separator is-style-dots"/>
