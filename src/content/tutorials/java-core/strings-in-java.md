---
title: "Strings in Java"
slug: "strings-in-java"
date: "2019-12-16 09:34:47"
category: "java-core"
categoryName: "java-core"
tags: ["Strings in Java"]
excerpt: ""
---

<p>String in java is an Object that represents a sequence of characters for e.g. “Programmer” is a string of 10 characters.</p>



<p>In java, string is also an immutable object which means it cannot be changed once it has been created.<br></p>



## Syntax to Create a String



<p>In 2 Ways:</p>



<ol><li><strong>Using String Literals:</strong><br>String str1 = “Hello”;<br>String str2 = “Hello”;</li><li><strong>Using new Keyword:</strong><br>String str1 = new String(“Hello”);<br>String str2 = new String(“Hello”);</li></ol>



## Using String Literals:



<p>As you see in the above example, Two String references are created (str1 &amp; str2). We know that Objects are created using new keyword But here we see that only 2 references are created and assigned a value “Hello” and we read above that String is an Object so how is literal creating object ?</p>



<p>Here the compiler does it for us automatically. The compiler creates the String Object and assigns it to the String reference str1.</p>



<p>Now what happens with str2 ? Does the compiler create another Object for that ? The answer is no ! Here since the Object “Hello” already exists in memory hence it is also assigned to any other reference String variables which are having the same value.<br></p>



<p><strong>Benefit of above strategy</strong>&nbsp;: JVM manages memory very efficiently by not creating the same String Objects again and referencing the same Object to other variables. This is the reason JVM is having seperate memory area for String Objects created via String literals called the&nbsp;<strong>String Constant Pool</strong>.</p>



<p>The memory area where this Object is first created is called the String Constant Pool.<br></p>



## Using new Literals:



<p>Seeing the above example, In this case the JVM creates 2 seperate Objects each with the same value.</p>



<p>Moreover, when we do String s = new String(“programmer”);</p>



<p>Then, inside the memory area 2 objects are created , one in the Heap area because of the new operator and one in the String Constant Pool area so that a new reference if created and assigned the same value, can point to that Object.<br></p>



## Other String related Classes



### 1. StringBuffer Class:



<p>While String is a fixed length, immutable character sequence, StringBuffer represents a growable and writable character sequence.</p>



<p>StringBuffer s = new StringBuffer("ProgrammerToday");<br></p>



### 2. StringBuilder Class:



<p>It represents a mutable sequence of characters i.e it can be modified.</p>



<p>StringBuilder str = new StringBuilder();<br>str.append("ProgrammerToday");<br></p>



### 3. StringTokenizer Class:



<p>Is used to break a string into tokens.</p>



<pre class="wp-block-preformatted">//seperate by whitespaces	
StringTokenizer st = new StringTokenizer("Welcome programmer to this website"," ");  
    while (st.hasMoreTokens()) {  
        System.out.println(st.nextToken());  
    }  
}  
</pre>



<p><strong>OUTPUT</strong></p>



<pre class="wp-block-preformatted">Welcome
programmer
to 
this
website
</pre>



## Few methods of String Class:



<p>Java String class provides a lot of methods to perform operations on strings. Few of them are : compare(), concat(), equals(), split(), length(), replace(), compareTo(), intern(), substring() etc.</p>



## String replace methods: 2 types



<p>There are two type of replace methods in java string.</p>



<ul><li>public String replace(char oldChar, char newChar) :<br>To replace a character with another one.</li><li>public String replace(CharSequence target, CharSequence replacement) :<br>To replace a string with another one.</li></ul>



## Examples:



<p>1.)</p>



<pre class="wp-block-preformatted">public class ReplaceExample1{  

  public static void main(String args[]){  
  String s1="Welcome to programmer today";  
  String replaceString=s1.replace('o','e');//replaces all occurrences of 'a' to 'e'  
  System.out.println(replaceString);  

}}
              </pre>



<p><strong>OUTPUT</strong></p>



<pre class="wp-block-preformatted">Welceme te pregrammer teday
              </pre>



<p>2.)</p>



<pre class="wp-block-preformatted">public class ReplaceExample1{  

  public static void main(String args[]){  
  String s1="Welcome to programmer today";  
  String replaceString=s1.replace('to','buddy at');
  //replaces all occurrences of 'a' to 'e'  
  System.out.println(replaceString);  

}} 
              </pre>



<p><strong>OUTPUT</strong></p>



<pre class="wp-block-preformatted">Welcome buddy at programmer today
              </pre>



## Why is String Immutable in java ?



<p>Consider a situation like below :</p>



<p>There is one String :</p>



```java
String s1 = “programmer”;
```



<p>We see that there is a reference variable with “programmer” as its value.</p>



<p>now take another reference variable s2 :</p>



```java
String s2 = s1.concat(“today”);
String s3 = s1;
```



<p>If String was not immutable then it would have modified the value of s1 to “programmertoday” and all the other references pointing to it would have also changed.</p>



<p><strong><em>To avoid this</em></strong>, String is made immutable in java and string literal concept is introduced.<br></p>



## Summary



<p>In this article we learnt about the Strings in java, ways to make a String, its some very useful methods and why String is immutable.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
