---
title: "Linkedlist - Internal implementation"
slug: "linkedlist-internal-implementation"
date: "2019-12-12 18:12:53"
category: "java-collections"
categoryName: "Java-Collections"
tags: []
excerpt: ""
---

<p>Internally linkedlist has a private static class called&nbsp;<code>Node</code>, which is used to add the elements, since linkedlist class is implemented as a&nbsp;<code>doubly linkedlist</code>&nbsp;so each node stores the reference of previous node as well along with the next node.</p>



<pre class="wp-block-preformatted">            
private static class Node&lt;E&gt; {
    E item;
    Node&lt;E&gt; next;
    Node&lt;E&gt; prev;
  
    Node(Node&lt;E&gt; prev, E element, Node&lt;E&gt; next) {
        this.item = element;
        this.next = next;
        this.prev = prev;
    }
  }
  </pre>



#### How do you add an element in a Linkedlist ?



<p><strong>Answer&nbsp;</strong>: using add() method</p>



<p><strong>Internally : What happens when you call add() method ?</strong></p>



<p>In a linked list when you call its add() method to add an element to the list, it internally calls the&nbsp;<code>linklast()</code>&nbsp;method.</p>



<pre class="wp-block-preformatted">public boolean add(E e) {
  linkLast(e);
  return true;
}
</pre>



<p>Also there are two transient variables called the&nbsp;<code>first</code>&nbsp;and&nbsp;<code>last</code>&nbsp;which are there to hold the reference of first and last nodes of the linkedlist.</p>



<pre class="wp-block-preformatted">      
/**
* Pointer to first node.
*/
transient Node&lt;E&gt; first;
  
/**
* Pointer to last node.
*/
transient Node&lt;E&gt; last;
</pre>



<p><code>In this method</code>&nbsp;a new node is created to store the new element and the variable last starts referring to this node. Also there is a condition check if this was the very first node which is being added, if that is the case then the variable first also start pointing to this new node along with the variable last.</p>



<pre class="wp-block-preformatted">      
/**
* Links e as last element.
*/
  void linkLast(E e) {
      final Node&lt;E&gt; l = last;
      final Node&lt;E&gt; newNode = new Node&lt;&gt;(l, e, null);
      last = newNode;
      if (l == null)
          first = newNode;
      else
          l.next = newNode;
      size++;
      modCount++;
  }
</pre>



<p>Other than add() method there are other methods as well to add elements in the linkedlist.</p>



<p>Another one is the&nbsp;<code>addFirst()</code>&nbsp;method</p>



<p><strong>Internally : What happens when you call addFirst() method ?</strong></p>



<p>This method internally calls&nbsp;<code>linkFirst()</code>&nbsp;method.</p>



<p>In this method a new node is created to store the added element and the variable first starts referring to this node (as this new node becomes the first node). There is also a check to see if it is the very first insertion in that case this node is the last node too. If it is not the first node then the previous “first” node now comes at the second position so its prev reference has to refer to the new node.</p>



<p>logical ! isn't it ?&nbsp;&nbsp;see the code below.</p>



<pre class="wp-block-preformatted"> 
 /**
 * Links e as first element.
 */
  private void linkFirst(E e) {
      final Node&lt;E&gt; f = first;
      final Node&lt;E&gt; newNode = new Node&lt;&gt;(null, e, f);
      first = newNode;
      if (f == null)
          last = newNode;
      else
          f.prev = newNode;
      size++;
      modCount++;
  }
 </pre>



<p>There is also an add() method to add element at a specific index. If that method is called then the already existing element at the passed index has to be shifted right.</p>



<p><strong>Want to add element at particular index ?</strong></p>



<p><strong>Answer</strong>&nbsp;: Use&nbsp;<code>add()</code>&nbsp;with index as argument</p>



<p>Internally : What happens when you call add(int index, E element) method ?/p&gt;</p>



<p>It checks for the index position, then checks if the index if last , in that case it calls linkLast() method otherwise it calls linkBefore() method which shifts already existing element to the right.</p>



<pre class="wp-block-preformatted"> 
public void add(int index, E element) {
  checkPositionIndex(index);

  if (index == size)
      linkLast(element);
  else
      linkBefore(element, node(index));
}
 </pre>



#### How do you remove element from a LinkedList ?



<hr class="wp-block-separator is-style-dots"/>



<p><strong>Answer</strong>&nbsp;: Using&nbsp;<code>remove()</code>&nbsp;method</p>



<p><strong>Internally : What happens when you call remove() method ?</strong></p>



<p>There are few types :</p>



<ul><li><strong>remove()</strong>&nbsp;: without any index then it removes the first occurrence of the specified element from this list as this method internally calls removeFirst() method which internally calls unlinkFirst(Node(E) f) method where it nullifies item value and its next reference.</li><li><strong>remove(int index)</strong>&nbsp;: Removes the element at the specified position in this list. Shifts any subsequent elements to the left (subtracts one from their indices). Returns the element that was removed from the list.</li><li><strong>removeFirst()</strong>&nbsp;: is used to remove and return the first element of the list.</li><li><strong>removeLast()</strong>&nbsp;: is used to remove and return the last element of the list.</li></ul>



<pre class="wp-block-preformatted">public E remove(int index) {
   checkElementIndex(index);
   return unlink(node(index));
}
</pre>



<pre class="wp-block-preformatted">    
**
* Unlinks non-null node x.
*/
E unlink(Node&lt;E&gt; x) {
   // assert x != null;
   final E element = x.item;
   final Node&lt;E&gt; next = x.next;
   final Node&lt;E&gt; prev = x.prev;

   if (prev == null) {
       first = next;
   } else {
       prev.next = next;
       x.prev = null;
   }

   if (next == null) {
       last = prev;
   } else {
       next.prev = prev;
       x.next = null;
   }

   x.item = null;
   size--;
   modCount++;
   return element;
}
</pre>



#### How do you fetch/get element from a LinkedList ?



<hr class="wp-block-separator is-style-dots"/>



<p><strong>Answer</strong>&nbsp;: Using&nbsp;<code>get()</code>&nbsp;method</p>



<p><strong>Internally : What happens when you call get() method ?</strong></p>



<p>An index is to be passed to get() method to fetch an element from the linkedlist.</p>



<pre class="wp-block-preformatted">public E get(int index) {
  //checkElementIndex() is of type void, it checks for IndexOutOfBoundsException, 
  //based on condition (index&gt;=0 &amp;&amp; index&lt;size)
  checkElementIndex(index); 
  return node(index).item;
}
</pre>



<p><code>getFirst() and getLast()</code>&nbsp;: fetches the respective first and last elements.<br></p>



## Summary



<p>I hope this article helped you in understanding the internal implementation of the linked list. You can try creating your own.</p>



<hr class="wp-block-separator is-style-dots"/>
