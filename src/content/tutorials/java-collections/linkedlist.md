---
title: "Linkedlist"
slug: "linkedlist"
date: "2019-01-19 06:08:00"
category: "java-collections"
categoryName: "Java-Collections"
tags: []
excerpt: ""
---

<p>It is a linear data structure, unlike arrays it is not stored at contiguous location, the elements called nodes are linked using pointers, each pointer pointing to the next node.</p>



<p>Each node consists of mainly two part:</p>



<ul><li>Data</li><li>Reference Link or address of next node and previous node</li></ul>



<p>In java internally linkedlist is implemented using doubly linked list, in which we can add &amp; remove elements from both sides of the list.<br></p>



## Features of LinkedList



<ul><li>Java LinkedList is an implementation of the List and Deque interfaces. It extends AbstractSequentialList and implements List and Deque interfaces.</li><li>It maintains the insertion order of the elements and also allow null elements.</li><li>In Java applications, we can use it as a List, stack or queue.</li><li>It does not support random access as it doesn’t implement RandomAccess Interface, so you cannot access elements randomly you have to access it sequentially(whereas Stack &amp; ArrayList do implement this interface).</li><li>You can use ListIterator/Iterator to iterate LinkedList elements.</li></ul>



### Different Ways to iterate over LinkedList



<pre class="wp-block-preformatted">      
import java.util.LinkedList;
import java.util.Iterator;
public class ProgrammerTodayLinkedListExample{

  public static void main(String[] args) {

   LinkedList&lt;String&gt; list = new LinkedList&lt;String&gt;();
   list.add("welcome");
   list.add("to");
   list.add("LinkedList");
      
   System.out.println("*****Iterate Using Iterator*****");
   for (Iterator i = list.iterator(); i.hasNext();) {
     System.out.println(i.next());
   }
   
   System.out.println("*****Iterate Using ListIterator*****");
   ListIterator&lt;String&gt; listIterator = linkedList.listIterator();
   while (listIterator.hasNext()) {
     System.out.println(listIterator.next());
   }
   
   System.out.println("*****Iterate Using Traditional for loop*****");
   for (int i = 0; i &lt; list .size(); i++) {
     System.out.println(list .get(i));
   }
    
   System.out.println("*****Iterate using Java8 forEach loop*****");
   // forEach Performs the given action for each element of the Iterable until 
   // all elements have been processed or the action throws an exception.
   linkedList.forEach(System.out::println); 
  }
}
</pre>



<p>OUTPUT</p>



<pre class="wp-block-preformatted">    
*****Iterate Using Iterator*****
welcome
to
LinkedList
*****Iterate Using ListIterator*****
welcome
to
LinkedList
*****Iterate Using Traditional for loop*****
welcome
to
LinkedList
*****Iterate using Java8 forEach loop*****
welcome
to
LinkedList    
    </pre>



## LinkedList as Deque



<p>Observe below in code block that on the left is the Deque Interface reference which creates a LinkedList object on the right. By this way linkedList can inherit Deque methods like addFirst(), addLast(), removeFirst(), removeLast(), etc methods.</p>



<pre class="wp-block-preformatted">    
import java.util.LinkedList;
import java.util.Deque;

public class LinkedListDequeExample 
{
  public static void main(String[] args) 
  {
  Deque&lt;String&gt; listDeque= new LinkedList&lt;String&gt;();
  listDeque.add(2);
  listDeque.addFirst(1);
  listDeque.addLast(3);
  listDeque.addFirst(0);
  listDeque.addLast(4);
      
  System.out.println("LinkedList contents : " + listDeque);
  System.out.println("LinkedList size : " + listDeque.size());
  listDeque.removeFirst();
  listDeque.removeLast();
  
  System.out.println("LinkedList contents : " + listDeque);
  System.out.println("LinkedList size : " + listDeque.size());	
  }
}
</pre>



<p>OUTPUT</p>



<pre class="wp-block-preformatted">      
  LinkedList contents : [0, 1, 2, 3, 4]
  LinkedList size : 5
  LinkedList contents : [1, 2, 3]
  LinkedList size : 3
  </pre>



## LinkedList to Streams in Java 8



<p>In java 8 use streams with forEach loop to iterate over the linkedlist.</p>



<pre class="wp-block-preformatted">    
List&lt;Integer&gt; ptlist= new LinkedList&lt;&gt;();
ptlist.add(11);
ptlist.add(22);
ptlist.add(33);
  
//Using stream to iterate through the List
ptlist.stream().forEach(System.out::println);
  </pre>



<p>OUTPUT</p>



<pre class="wp-block-preformatted">    
11
22
33 
  </pre>



### Difference between ArrayList and LinkedList | Usage



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>ArrayList</th><th>LinkedList</th></tr></thead><tbody><tr><td>1</td><td>Insertions &amp; deletions are slower</td><td>Insertions &amp; deletions are easy and fast in LinkedList because there is no resizing like arrays and then copying to another array if it gets full.</td></tr><tr><td>2</td><td>Memory overhead is less as compared to LL as it stores only the data</td><td>Memory overhead is more as it stores both address and data</td></tr><tr><td>3</td><td>Accessing an element in an array is fast</td><td>while Linked list takes linear time(i.e have to start from the head), so it is quite a bit slower</td></tr><tr><td>4</td><td>Arrays are of fixed size</td><td>Linked lists are dynamic and flexible and can expand and contract its size</td></tr><tr><td>5</td><td>In an array, memory is assigned during compile time</td><td>while in a Linked list it is allocated during execution or runtime</td></tr><tr><td>4</td><td>Arrays are of fixed size</td><td>Linked lists are dynamic and flexible and can expand and contract its size</td></tr></tbody></table></figure>



#### Example : Reverse a LinkedList without creating another one(without using additional space)



<p><strong>Algorithm:</strong></p>



<ol><li>Create a linked list with n elements.</li><li>Run the loop for n/2 times where ‘n’ is the number of elements in the linkedlist.</li><li>In the first pass, Swap the first and nth element.</li><li>In the second pass, Swap the second and (n-1)th element and so on till you reach the mid of the linked list.</li><li>Return the linked list after loop termination.</li></ol>



<pre class="wp-block-preformatted">      
import java.util.*; 

public class LinkedListTest2 { 
public static void main(String[] args) 
{ 
    // Declaring linkedlist without any initial size 
    LinkedList&lt;Integer&gt; linkedli = new LinkedList&lt;Integer&gt;(); 

    // Appending elements at the end of the list 
    linkedli.add(new Integer(1)); 
    linkedli.add(new Integer(2)); 
    linkedli.add(new Integer(3)); 
    linkedli.add(new Integer(4)); 
    linkedli.add(new Integer(5)); 
    System.out.print("Elements before reversing: " + linkedli); 

    // Calling user defined function for reversing 
    linkedli = reverseLinkedList(linkedli); // or use Collections.reverse(linkedli); 
    System.out.print("\nElements after reversing: " + linkedli); 
} 

// Takes a linkedlist as a parameter and returns a reversed linkedlist 
public static LinkedList&lt;Integer&gt; reverseLinkedList(LinkedList&lt;Integer&gt; llist) 
{ 
    for (int i = 0; i &lt; llist.size() / 2; i++) { 
        Integer temp = llist.get(i); 
        llist.set(i, llist.get(llist.size() - i - 1)); 
        llist.set(llist.size() - i - 1, temp); 
    } 

    // Return the reversed arraylist 
    return llist; 
} 
} 
</pre>



<p>Time Complexity: O(n/2)<br>Space Complexity: O(1)</p>



<p>Output:</p>



<pre class="wp-block-preformatted">Elements before reversing: [1, 2, 3, 4, 5]
Elements after reversing: [5, 4, 3, 2, 1]
</pre>



#### Good To Know - Internal working of LinkedList



<p>Click "<a href="https://programmertoday.com/linkedlist-internal-implementation/">Internals of LinkedList</a>" to Read More ...</p>



<hr class="wp-block-separator is-style-dots"/>
