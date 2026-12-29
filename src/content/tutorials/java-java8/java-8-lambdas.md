---
title: "Java 8 - Lambdas"
slug: "java-8-lambdas"
date: "2019-02-06 07:58:00"
category: "java-java8"
categoryName: "java-java8"
tags: ["Java 8 Lambdas"]
excerpt: ""
---

<p>Lambda expressions or functions are nameless functions i.e just as anonymous function with no name.</p>



<p>Java earlier being only OOP language there was no existense of functions outside the object or instance. But since java 8 functional programming was introduced you can define functions, give them reference variables or pass them as method arguments and more.</p>



## Lambda syntax :



<p><code>(x,y) -&gt; x+y<br>1. (parameters) -&gt; expression<br>2. (parameters) -&gt; {statements;}<br>3. () -&gt; expression</code><br></p>



## Some features of Lambda Expressions :



<ol><li>A lambda expression can have zero, one or more parameters.</li><li>When there is a single parameter, if its type is inferred, it is not mandatory to use parentheses. e.g. a -&gt; return a*a.</li><li>The body of the lambda expressions can contain zero, one or more statements. If body of lambda expression has single statement curly brackets are not mandatory and the return type of the anonymous function is the same as that of the body expression. When there is more than one statement in body than these must be enclosed in curly brackets.</li></ol>



## Lambda relationship with Functional interfaces



<p>SAM-Single Abstract Method Inferfaces also called as functional interfaces, java 8 enforces the rule of SAM by annotating these interfaces with a new annotation i.e @FunctionalInferface</p>



<pre class="wp-block-preformatted">        
@FunctionalInterface
public interface Runnable {
    public abstract void run();
}        
      </pre>



<p>If you try to add a new method in any functional interface, compiler would not allow you to do this and will throw compile time error.</p>



<p><strong>So, How are they related ?</strong></p>



<p>Let us see an example to find the relation, there is a thread which prints "Test Functional Interface"</p>



<pre class="wp-block-preformatted">        
new Thread(new Runnable() {
    @Override
    public void run() {
        System.out.println("Test Functional Interface");
    }
}).start();
        
      </pre>



<p>When we use lambda here , above code equivalent lambda is like this :</p>



<pre class="wp-block-preformatted">        
new Thread(
    () -&gt;   {
                System.out.println("My Runnable run method");
            }
  ).start();
        
      </pre>



<p>In simple words, a lambda expression is an instance of a functional interface.<br></p>



## Examples : Java 8 lambda expression



<p><strong>1. Iterating over a List and perform some operations</strong></p>



<pre class="wp-block-preformatted">        
List&lt;String&gt; list = new ArrayList();
list.add("1");
list.add("2");
  
list.forEach(p -&gt;  {
                    System.out.println(p);
                    //Do more work
                    }
                  );
        
      </pre>



<p><strong>2. Create a new runnable and pass it to thread</strong></p>



<pre class="wp-block-preformatted">        
new Thread(
    () -&gt; System.out.println("My Runnable");
).start();  
        
      </pre>



<p><strong>3. Sorting employees objects by their name</strong></p>



<pre class="wp-block-preformatted">        
public class LambdaIntroduction {

public static void main (String[] ar){
  Employee[] employees  = {
      new Employee("David"),
      new Employee("Naveen"),
      new Employee("Alex"),
      new Employee("Richard")};
    
  System.out.println("Before Sorting Names: "+Arrays.toString(employees));
  Arrays.sort(employees, Employee::nameCompare);
  System.out.println("After Sorting Names "+Arrays.toString(employees));
        }
  }

class Employee {
  String name;
  
  Employee(String name) {
    this.name = name;
  }
  
  public static int nameCompare(Employee a1, Employee a2) {
    return a1.name.compareTo(a2.name);
  }
    
  public String toString() {
    return name;
  }
}
  
Output:
  
Before Sorting Names: [David, Naveen, Alex, Richard]
After Sorting Names [Alex, David, Naveen, Richard]  
        
      </pre>



## Summary



<p>In this article we learnt about Java 8 lambda expression, we learnt its syntax, its features, lambda with functional interface and its various other implementations with examples, try it out.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
