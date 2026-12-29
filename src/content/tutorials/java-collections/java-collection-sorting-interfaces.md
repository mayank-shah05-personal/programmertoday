---
title: "Java collection Sorting Interfaces"
slug: "java-collection-sorting-interfaces"
date: "2019-12-14 07:20:12"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Java collection Sorting Interfaces"]
excerpt: ""
---

<p>These sorting interfaces are found in java.lang package</p>



<p>Sorting of Collections: using</p>



<ol><li>Comparable Interface : used for sorting<ol><li>String objects</li><li>Wrapper class objects</li><li>User-defined class objects</li></ol></li><li>Comparator Interface : used for sorting<ol><li>User-defined class objects</li></ol></li></ol>



## Comparable Interface



<hr class="wp-block-separator is-style-dots"/>



<p>Java Comparable interface is used to sort or order the objects of the user-defined class. This interface contains only one method named compareTo(Object). It provides a single sorting sequence only i.e. you can sort the elements on the basis of single data member only. For example, it may be rollno, name, age or anything else.</p>



<p>public int compareTo(Object obj): It is used to compare the current object with the specified object. It returns</p>



<ol><li>positive integer, if the current object is greater than the specified object.</li><li>negative integer, if the current object is less than the specified object.</li><li>zero, if the current object is equal to the specified object.</li></ol>



<p><strong>Note :</strong>&nbsp;String class and Wrapper classes implement the Comparable interface by default. So if you store the objects of string or wrapper classes in a list, set or map, it will be Comparable by default.<strong>Example :</strong></p>



<p>Of the Comparable interface that sorts the list elements on the basis of age.</p>



<pre class="wp-block-preformatted">                  
class Student implements Comparable&lt;Student&gt;{  
  int rollno;  
  String name;  
  int age;  
  Student(int rollno,String name,int age){  
  this.rollno=rollno;  
  this.name=name;  
  this.age=age;  
}  
  
public int compareTo(Student st){  
  if(age==st.age)  
    return 0;  
    else if(age&gt;st.age)  
    return 1;  
    else  
    return -1;  
  }  
}  

import java.util.*;  
public class TestSort1{  
public static void main(String args[]){  
  ArrayList&lt;Student&gt; al=new ArrayList&lt;Student&gt;();  
  al.add(new Student(101,"Vijay",23));  
  al.add(new Student(106,"Ajay",27));  
  al.add(new Student(105,"Jai",21));  
  
Collections.sort(al);  
for(Student st:al){  
    System.out.println(st.rollno+" "+st.name+" "+st.age);  
    }  
  }  
} </pre>



## Comparator Interface



<hr class="wp-block-separator is-style-dots"/>



<p>This interface contains 2 methods compare(Object obj1,Object obj2) and equals(Object element). It provides multiple sorting sequences, i.e., you can sort the elements on the basis of any data member, for example, rollno, name, age or anything else.</p>



<p>public void sort(List list, Comparator c): is used to sort the elements of List by the given Comparator.</p>



<ol><li>positive integer, if the current object is greater than the specified object.</li><li>negative integer, if the current object is less than the specified object.</li><li>zero, if the current object is equal to the specified object.</li></ol>



<p><strong>Note :</strong>&nbsp;String class and Wrapper classes implement the Comparable interface by default. So if you store the objects of string or wrapper classes in a list, set or map, it will be Comparable by default.<strong>Example :</strong></p>



<p>Of the Comparable interface that sorts the list elements on the basis of age.</p>



<pre class="wp-block-preformatted">                  
class Student{  
  int rollno;  
  String name;  
  int age;  
  Student(int rollno,String name,int age){  
  this.rollno=rollno;  
  this.name=name;  
  this.age=age;  
  }  
}  

import java.util.*;  
class AgeComparator implements Comparator&lt;Student&gt;{  
  public int compare(Student s1,Student s2){  
    if(s1.age==s2.age)  
    return 0;  
    else if(s1.age&gt;s2.age)  
    return 1;  
    else  
    return -1;  
  }  
}  

import java.util.*;  
import java.io.*;  
class Simple{  
public static void main(String args[]){  
  
ArrayList&lt;Student&gt; al=new ArrayList&lt;Student&gt;();  
al.add(new Student(101,"Vijay",23));  
al.add(new Student(106,"Ajay",27));  
al.add(new Student(105,"Jai",21));  
  
System.out.println("Sorting by Name");  
  
Collections.sort(al,new NameComparator());  
for(Student st: al){  
System.out.println(st.rollno+" "+st.name+" "+st.age);  
}  
  
System.out.println("Sorting by age");  
  
Collections.sort(al,new AgeComparator());  
for(Student st: al){  
System.out.println(st.rollno+" "+st.name+" "+st.age);  
}  
}  

}  </pre>



## Summary



<p>In this article we learnt about Java collections sorting and its various types. We learnt about Comparable and Comparator interface.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
