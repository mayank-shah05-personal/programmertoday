---
title: "Garbage collection in Java"
slug: "garbage-collection-in-java"
date: "2019-12-16 09:40:12"
category: "java-core"
categoryName: "java-core"
tags: ["Garbage collection in Java", "When does java perform garbage collection?", "How to request JVM for garbage collection"]
excerpt: ""
---

<p>In java, Garbage means unreferenced objects.</p>



<p>Garbage Collection is process of reclaiming the runtime unused memory automatically. In other words, it is a way to destroy the unused objects.</p>



<p>In the Java programming language, dynamic allocation of objects is achieved using the new operator. An object once created uses some memory and the memory remains allocated till there are references for the use of the object.</p>



<p>When there are no references to an object, it is assumed to be no longer needed, and the memory, occupied by the object can be reclaimed. There is no explicit need to destroy an object as Java handles the de-allocation automatically.</p>



<p>The technique that accomplishes this is known as Garbage Collection. Those Programs that do not de-allocate memory can eventually crash when there is no memory left in the system to allocate. These programs are said to have memory leaks.</p>



<p>In C language, it is the programmer’s responsibility to de-allocate memory allocated dynamically using free() function. This is where Java memory management has an advantage.<br></p>



## When does java perform garbage collection?



<p>There are many ways:</p>



<ul><li>By nulling the reference</li><li>By assigning a reference to another</li><li>By anonymous object etc</li></ul>



<ol><li><strong>By nulling a reference:</strong><br>Department obj=new Department ();<br>obj=null;</li><li><strong>By assigning a reference to another:</strong><br>Department obj1=new Department ();<br>Department obj2=new Department ();<br>obj1=obj2; //now the first object referred by obj1<br>// is available for garbage collection</li><li><strong>By anonymous object:</strong><br>new Department ();</li></ol>



## How to request JVM for garbage collection



<p><strong>Before we find out these ways, we must know what is finalize()</strong></p>



<p class="has-medium-font-size"><strong>Finalization</strong></p>



<p>finalize() method is present in Object class with following prototype. Syntax : protected void finalize() throws Throwable.</p>



<p>Just before destroying an object, Garbage Collector calls finalize() method on the object to perform cleanup activities. Once finalize() method completes, Garbage Collector destroys that object.</p>



<p>Once we made object eligible for garbage collection, it may not destroy immediately by garbage collector. Whenever JVM runs Garbage Collector program, then only object will be destroyed. But when JVM runs Garbage Collector, we can not expect.<br></p>



<p class="has-medium-font-size"><strong>We can also request JVM to run Garbage Collector.</strong><br></p>



<p>There are two ways to do it :</p>



<ul><li>Using System.gc() method : System class contain static method gc() for requesting JVM to run Garbage Collector.</li><li>Using Runtime.getRuntime().gc() method : Runtime class allows the application to interface with the JVM in which the application is running. Hence by using its gc() method, we can request JVM to run Garbage Collector.</li></ul>



<pre class="wp-block-preformatted">// Java program to demonstrate requesting 
// JVM to run Garbage Collector
public class Test
{
    public static void main(String[] args) throws InterruptedException
    {
        Test t1 = new Test();
        Test t2 = new Test();
          
        // Nullifying the reference variable
        t1 = null;
          
        // requesting JVM for running Garbage Collector
        System.gc();
          
        // Nullifying the reference variable
        t2 = null;
          
        // requesting JVM for running Garbage Collector
        Runtime.getRuntime().gc();
      
    }
      
    @Override
    // finalize method is called on object once 
    // before garbage collecting it
    protected void finalize() throws Throwable
    {
        System.out.println("Garbage collector called");
        System.out.println("Object garbage collected : " + this);
    }
}
              </pre>



<p><strong>OUTPUT</strong></p>



<pre class="wp-block-preformatted">Garbage collector called
Object garbage collected : Test@46d08f12
Garbage collector called
Object garbage collected : Test@481779b8
              </pre>



<p><strong>Note</strong>:&nbsp;<code>Object class</code>&nbsp;finalize() method has empty implementation, thus it is recommended to override finalize() method to dispose of system resources or to perform other cleanup.<br></p>



## Summary



<p>In this article we learnt about Garbage Collection in Java. Finalization in garbage collection and how to request JVM to run Garbage Collection.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
