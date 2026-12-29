---
title: "Java - HashSet Class"
slug: "java-hashset-class"
date: "2019-12-13 17:12:57"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Java Collection", "Java - HashSet Class", "Hierarchy of HashSet class", "HashSet Constructors", "Internal working of a HashSet", "Convert HashSet to ArrayList using java 8 Stream Apis", "When to use HashSet ?", "Difference between HashSet and TreeSet"]
excerpt: ""
---

<p>The Hashset class implements the Set interface. The underlying data structure for hashset is the hashtable The insertion order is not maintained in Set, Objects are inserted based on hashcodes. It allows to store null elements.<br></p>



## Hierarchy of HashSet class



<pre class="wp-block-preformatted">public class HashSet&lt;E&gt; extends AbstractSet&lt;E&gt; 
                        implements Set&lt;E&gt;, Cloneable, Serializable
{ //implementation }
</pre>



<p>The HashSet class extends AbstractSet class which implements Set interface. The Set interface inherits Collection and Iterable interfaces in hierarchical order.<br></p>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/HashsetHierarchy.png" alt="HashSet Class Hierarchy"/></figure>



### HashSet Constructors



<ol><li>HashSet hs =&nbsp;<strong>new HashSet();</strong><br>Default initial capacity is 16 and default load factor is 0.75.</li><li>HashSet hs =&nbsp;<strong>new HashSet(int initialCapacity);</strong><br>initializes a HashSet with a specified capacity.</li><li>HashSet hs =&nbsp;<strong>new HashSet(int initialCapacity, float loadFactor);</strong><br>initializes a HashSet with a specified capacity and load factor (0.75)</li><li>HashSet hs =&nbsp;<strong>new HashSet(Collection C);</strong><br>It is used to initialize HashSet with the elements of Collection(Eg: an arraylist)</li></ol>



##### Initial Capacity



<p>Initial Capacity means the number of buckets in the HashSet(internally backing HashMap) when it is created and ofcourse the number of buckets will increase automatically if the current size gets full.</p>



<p><strong>By Default :</strong>&nbsp;the initial capacity is 16, we can override this by passing the capacity in one of its Constructors like this : HashSet(int initialCapacity).<br></p>



##### Load Factor



<p>The load factor is a measure of how full the HashSet is allowed to get before its capacity is automatically increased and the Default load factor is 0.75.</p>



<p>There is a&nbsp;<strong>threshold</strong>&nbsp;before the backing hashtable gets rehashed. So when the number of entries in the hash table exceeds the threshold (which is the product of the load factor and the current capacity), then the hash table is rehashed (which means, internal data structures are rebuilt) so that the hash table has approximately twice the number of buckets.</p>



<p><strong>By Default :</strong>&nbsp;In the HashSet, the internal capacity is 16 and load factor is 0.75. The number of buckets will automatically get increased when the table has 12 elements(16 X 0.75) in it.<br></p>



## Internal working of a HashSet



<p>All the classes of Set interface internally backed up by Map. HashSet uses HashMap for storing its object internally. You must be wondering that to enter a value in HashMap we need a key-value pair, but in HashSet we are passing only one value.</p>



<p><strong>Storage in HashMap</strong></p>



<p>Actually the value we insert in HashSet acts as key to the map Object and for its value java uses a constant variable. So in key-value pair all the keys will have same value</p>



<p>If we look at add() method of HashSet class:</p>



<pre class="wp-block-preformatted">public boolean add(E e)
{
   return map.put(e, PRESENT) == null;
}
/* Where PRESENT is a Dummy value to associate with an Object in Map
   private static final Object PRESENT = new Object(); */
</pre>



#### Methods in HashSet Class



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>Method</th><th>Description</th></tr></thead><tbody><tr><td>1</td><td>boolean add​(E e)</td><td>This method Adds the specified element to the set if it is not already present.&nbsp;<strong>Important :</strong>&nbsp;This method internally uses equals() method, so it the element is duplicate it is not added to the set.</td></tr><tr><td>2</td><td>boolean contains​(Object o)</td><td>Returns true if this set contains the specified element else returns false</td></tr><tr><td>3</td><td>boolean isEmpty()</td><td>Returns true if this set contains no elements.</td></tr><tr><td>4</td><td>boolean remove​(Object o)</td><td>Removes the specified element from this set if it is present.</td></tr><tr><td>5</td><td>void clear()</td><td>Removes all of the elements from this set.</td></tr><tr><td>6</td><td>Object clone()</td><td>Returns a shallow copy of this HashSet instance: the elements themselves are not cloned.</td></tr><tr><td>7</td><td>Iterator iterator()</td><td>Returns an iterator over the elements in this set.</td></tr><tr><td>8</td><td>int size()</td><td>Returns the number of elements in this set (its cardinality).</td></tr><tr><td>9</td><td>Spliterator spliterator()</td><td>Creates a late-binding and fail-fast Spliterator over the elements in this set.</td></tr></tbody></table></figure>



## Coding Examples



##### 1. Add, remove and iterate over HashSet



<pre class="wp-block-preformatted">  //1.Create HashSet
  HashSet&lt;String&gt; hs = new HashSet&lt;&gt;();
   
  //2.Add elements to HashSet
  hs.add("Apple");
  hs.add("Ball");
  hs.add("Cat");
  hs.add("Dog");
  hs.add("Elephant");
   
  System.out.println("HashSet : "+hs);
   
  //3.Check if element exists
  boolean found = hs.contains("Apple");  //true
  System.out.println("Found : "+found);
   
  //4.Remove an element
  hs.remove("Dog");
   
  //5.Iterate over values
  Iterator&lt;String&gt; itr = hs.iterator();
  System.out.println("HashSet After removal of Dog -") 
  while(itr.hasNext())
  {
      String value = itr.next(); 
      System.out.println("Value: " + value);
  }
  </pre>



<p><strong>Output</strong></p>



<pre class="wp-block-preformatted">    HashSet : [Apple, Ball, Cat, Dog, Elephant]
    Found : true
    HashSet After removal of Dog - 
    Value: Apple
    Value: Ball
    Value: Cat
    Value: Elephant</pre>



##### 2. Create HashSet from another Collection



<pre class="wp-block-preformatted">  public static void main(String args[]){  
  ArrayList&lt;String&gt; list=new ArrayList&lt;String&gt;();  
      list.add("Apple");  
      list.add("Ball");  
        
      HashSet&lt;String&gt; hs=new HashSet(list);  
      hs.add("Cat");  
      Iterator&lt;String&gt; i=hs.iterator();  
      while(i.hasNext())  
      {  
      System.out.println(i.next());  
      }  
  } 
    </pre>



<p><strong>Output</strong></p>



<pre class="wp-block-preformatted">    Apple
    Ball
    Cat</pre>



##### 3. Convert HashSet to ArrayList using java 8 <a href="https://websitemayanks.firebaseapp.com/java8-stream">Stream Apis</a>



<pre class="wp-block-preformatted">    HashSet&lt;String&gt; hs = new HashSet&lt;&gt;();
      hs.add("Apple");
      hs.add("Ball");
      hs.add("Cat");
        
      List&lt;String&gt; arrayList = hs.stream().collect(Collectors.toList());
        
      System.out.println(arrayList);
    </pre>



<p><strong>Output</strong></p>



<pre class="wp-block-preformatted">      [Apple, Ball, Cat] </pre>



## When to use HashSet ?



<p>Yes developers may also use ArrayList for storing elements, But in Scenarios where you want to have distinct elements with no duplicates, use of HashSet will be very useful.</p>



## Difference between HashSet and TreeSet



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>HashSet</th><th>TreeSet</th></tr></thead><tbody><tr><td>1</td><td>For operations like search, insert and delete. It takes constant time for these operations on average. HashSet is faster than TreeSet. HashSet is Implemented using a hash table</td><td>TreeSet takes O(Log n) for search, insert and delete which is higher than HashSet. But TreeSet keeps sorted data. TreeSet is implemented using a Self Balancing Binary Search Tree (Red-Black Tree). TreeSet is backed by TreeMap in Java.</td></tr><tr><td>2</td><td>Elements in HashSet are not ordered.</td><td>maintains objects in Sorted order defined by either Comparable or Comparator method in Java. TreeSet elements are sorted in ascending order by default.</td></tr><tr><td>3</td><td>HashSet allows null object</td><td>TreeSet doesn’t allow null Object and throw NullPointerException, Why, because TreeSet uses compareTo() method to compare keys and compareTo() will throw java.lang.NullPointerException.</td></tr><tr><td>4</td><td>HashSet uses equals() method to compare two object in Set and for detecting duplicates.</td><td>TreeSet uses compareTo() method for same purpose. If equals() and compareTo() are not consistent, i.e. for two equal object equals should return true while compareTo() should return zero, than it will break contract of Set interface and will allow duplicates in Set implementations like TreeSet</td></tr></tbody></table></figure>



<hr class="wp-block-separator is-style-dots"/>
