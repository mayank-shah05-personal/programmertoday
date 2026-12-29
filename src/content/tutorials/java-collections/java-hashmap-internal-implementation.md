---
title: "Java - HashMap Internal implementation"
slug: "java-hashmap-internal-implementation"
date: "2019-12-12 18:03:36"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Java - HashMap Internal implementation", "How hashmap works", "what do you mean by hashing ?", "Buckets in hashmap", "entry class in hashmap", "How HashMap.put() method works internally", "Improvements in HashMap in Java 8"]
excerpt: ""
---

<p>I assume you are already aware of the basic usage of put(i.e to insert an element) and get(to fetch an element) methods of the HashMap, to understand HashMap’s internal implementation we will have a deeper look into these methods, meaning - how key-value pairs are stored and how value is fetched by key.<br></p>



## Do you know how HashMap works ?



<hr class="wp-block-separator is-style-dots"/>



<p><strong>If someone asks you or want's to understand how does it work ?</strong></p>



<p>Answer to this question will be very straight forward - On the principle of&nbsp;<strong>Hashing</strong>,<br>Where hashing function in involved in mapping Objects when putting the elements and also when getting the elements.<br></p>



## What do you mean by Hashing ?



<hr class="wp-block-separator is-style-dots"/>



<p>Hashing is an important Data Structure which is designed to use a special function called the Hash function which is used to map a given value with a particular key for faster access of elements. In Java terms converting an Object into its integer form using hashcode() method. The hash function should return the same code each and every time the function is applied to the same object which means that two equal objects must produce the same hash code.</p>



<p>Whenever you insert new key-value pair using put() method, HashMap blindly doesn’t allocate index in the table[] array. Instead it calls hash function on the key. HashMap has its own hash function to calculate the hash code of the key. This function is implemented so that it overcomes default poorly implemented hashCode() methods. Below is implementation code of hash().</p>



<pre class="wp-block-preformatted">final int hash(Object k) {
  int h = 0;
  if (useAltHashing) {
  if (k instanceof String) {
return sun.misc.Hashing.stringHash32((String) k);
      }
      h = hashSeed;
  }
  h ^= k.hashCode();

// This function ensures that hashCodes that differ only by
// constant multiples at each bit position have a bounded
// number of collisions (approximately 8 at default load //factor).
    h ^= (h &gt;&gt;&gt; 20) ^ (h &gt;&gt;&gt; 12);
    return h ^ (h &gt;&gt;&gt; 7) ^ (h &gt;&gt;&gt; 4);
}
</pre>



<p>After calculating the hash code of the key, it calls indexFor() method by passing the hash code of the key and length of the table[] array. This method returns the index in the table[] array for that particular key-value pair.</p>



<pre class="wp-block-preformatted">/* Returns index for hash code h. */
static int indexFor(int h, int length) {
    return h &amp; (length-1);
}
</pre>



### Buckets



<p>A bucket is one element of HashMap array. It is used to store nodes. Two or more nodes can have the same bucket. In that case link list structure is used to connect the nodes. Buckets are different in capacity. A relation between bucket and capacity is as follows:</p>



<p><strong>capacity = number of buckets * load factor</strong></p>



<p>A single bucket can have more than one nodes, it depends on hashCode() method. The better your hashCode() method is, the better your buckets will be utilized.<br></p>



## Entry class in HashMap



<p>So what is the use of Entry[] in a HashMap ? The HashMap stores the Objects as Entry instances, not as key and value.</p>



<p><strong>Hmm.. So why is it so important that one should know about it ?</strong></p>



<p>HashMap has an inner class called an Entry Class which holds the key and values. There is also something called next, which you will get to know a bit later.</p>



<pre class="wp-block-preformatted">static class Entry&lt;K,V&gt; implements Map.Entry&lt;K,V&gt;
{
    final K key;
    V value;
    Entry&lt;K,V&gt; next;
    final int hash;
    ........
}
</pre>



<p>You know that the HashMap stores the Entry instances in an array and not directly as key-value pairs. In order to store a value, it uses a method - put() of the HashMap. Let's go and see how it works.</p>



## How HashMap.put() method works internally



<p>When we call put method, hashcode() method of the key object class is called so that hash function of the map can find a bucket location to store value object, which is actually an index of the internal array, known as the table.</p>



<p>HashMap internally stores mapping in the form of Map.Entry object which contains both key and value object.</p>



<p>Since the internal array of HashMap is of fixed size, and if you keep storing objects, at some point of time hash function will return same bucket location for two different keys, this is called collision in HashMap. In this case, a linked list is formed at that bucket location and a new entry is stored as next node</p>



<p>If we try to retrieve an object from this linked list, we need an extra check to search correct value, this is done by equals() method. Since each node contains an entry, HashMap keeps comparing entry's key object with the passed key using equals() and when it returns true, Map returns the corresponding value.</p>



<p>Since searching inlined list is O(n) operation, in worst case hash collision reduce a map to linked list. This issue is recently addressed in Java 8 by replacing linked list to the tree to search in O(logN) time.</p>



<pre class="wp-block-preformatted">  transient Entry[] table;
</pre>



<pre class="wp-block-preformatted">  /**
  * Associates the specified value with the specified key in this map. If the
  * map previously contained a mapping for the key, the old value is
  * replaced.
  *
  * @param key
  *        	key with which the specified value is to be associated
  * @param value
  *        	value to be associated with the specified key
  * @return the previous value associated with &lt;tt&gt;key&lt;/tt&gt;, or &lt;tt&gt;null&lt;/tt&gt;
  *     	if there was no mapping for &lt;tt&gt;key&lt;/tt&gt;. (A &lt;tt&gt;null&lt;/tt&gt; return
  *     	can also indicate that the map previously associated
  *     	&lt;tt&gt;null&lt;/tt&gt; with &lt;tt&gt;key&lt;/tt&gt;.)
  */
  public V put(K key, V value) {
      if (key == null)
      return putForNullKey(value);
      int hash = hash(key.hashCode());
      int i = indexFor(hash, table.length);
      for (Entry&lt;K , V&gt; e = table[i]; e != null; e = e.next) {
          Object k;
          if (e.hash == hash &amp;&amp; ((k = e.key) == key || key.equals(k))) {
              V oldValue = e.value;
              e.value = value;
              e.recordAccess(this);
              return oldValue;
          }
      }
   
      modCount++;
      addEntry(hash, key, value, i);
      return null;
  }
</pre>



#### How HashMap.get() method works internally



<hr class="wp-block-separator is-style-dots"/>



<pre class="wp-block-preformatted">  /**
  * Returns the value to which the specified key is mapped, or {@code null}
  * if this map contains no mapping for the key.
  *
  *
   
  * More formally, if this map contains a mapping from a key {@code k} to a
  * value {@code v} such that {@code (key==null ? k==null :
  * key.equals(k))}, then this method returns {@code v}; otherwise it returns
  * {@code null}. (There can be at most one such mapping.)
  *
  *
   
  * A return value of {@code null} does not &lt;i&gt;necessarily&lt;/i&gt; indicate that
  * the map contains no mapping for the key; it's also possible that the map
  * explicitly maps the key to {@code null}. The {@link #containsKey
  * containsKey} operation may be used to distinguish these two cases.
  *
  * @see #put(Object, Object)
  */
  public V get(Object key) {
      if (key == null)
      return getForNullKey();
      int hash = hash(key.hashCode());
      for (Entry&lt;K , V&gt; e = table[indexFor(hash, table.length)]; e != null; e = e.next) {
          Object k;
          if (e.hash == hash &amp;&amp; ((k = e.key) == key || key.equals(k)))
              return e.value;
      }
      return null;
  }
</pre>



<ul><li>Step 1 : First checks whether specified key is null or not. If the key is null, it calls getForNullKey()method.</li><li>Step 2 : If the key is not null, hash code of the specified key is calculated.</li><li>Step 3 : indexFor() method is used to find out the index of the specified key in the table[] array.</li><li>Step 4 : After getting index, it will iterate though linked list at that position and checks for the key using equals() method. If the key is found, it returns the value associated with it. otherwise returns null.</li></ul>



## Important Summary



<ol><li>Time complexity is almost constant for put and get method until rehashing is not done.</li><li>In case of collision, i.e. index of two or more nodes are same, nodes are joined by link list i.e. second node is referenced by first node and third by second and so on.</li><li>If key given already exist in HashMap, the value is replaced with new value.</li><li>hash code of null key is 0.</li><li>When getting an object with its key, the linked list is traversed until the key matches or null is found on next field.</li><li>Data structure to store entry objects is an array named table of type Entry.</li><li>A particular index location in array is referred as bucket, because it can hold the first element of a linkedlist of entry objects.</li><li>Key object’s hashCode() is required to calculate the index location of Entry object.</li><li>Key object’s equals() method is used to maintain uniqueness of keys in map.</li><li>Value object’s hashCode() and equals() method are not used in HashMap’s get() and put()methods.</li><li>Hash code for null keys is always zero, and such entry object is always stored in zero index in Entry[].</li></ol>



## Improvements in HashMap in Java 8



<p>With Java 8 comes a new concept of conversion of buckets from Linked List to Balanced Trees in HashMaps.</p>



<p>Why ? Did it make anything better ? - Yes, it increases the performance and reduces the worst case time complexity from O(n) to O(log(n)).</p>



##### Let's go into a bit of Detail



<p>In the Java 8 implementation of HashMap class three more parameters were introduced :</p>



<pre class="wp-block-preformatted">static final int TREEIFY_THRESHOLD = 8;
static final int UNTREEIFY_THRESHOLD = 6;
static final int MIN_TREEIFY_CAPACITY = 64;</pre>



<p><strong>TREEIFY_THRESHOLD :</strong>&nbsp;In a Hashmap when any bucket or index is have more than 8 elements with the same hashcode, then automatically the implementation is changed from linkedlist to Balanced Tree.</p>



<p><strong>UNTREEIFY_THRESHOLD :</strong>&nbsp;If elements are not more than 6 elements in the same bucket, then the balanced tree reverts back to linkedList.</p>



<p><strong>MIN_TREEIFY_CAPACITY :</strong>&nbsp;So conversion to Balanced Tree is not gonna happen each time the elements in a bucket becomes more than 8, but it should also check if the total number of buckets in that hashmap is more than 64. Only in this case the bucket of that HashMap will transform to a Balanced Tree.</p>



<p>You may have come across a term called Bins in Javadocs or portals, By bins they mean the elements or nodes of TreeNodes.</p>



<p>So the Bins (elements or nodes) of TreeNodes may be traversed and used like any others, but additionally support faster lookup when overpopulated. So this is one of the reason why Tree is being used here. However, since the vast majority of bins in normal use are not overpopulated, checking for the existence of tree bins may be delayed in the course of table methods.</p>



<p>Tree bins (i.e. bins whose elements are all TreeNodes) are ordered primarily by hashCode, but in the case of ties, if two elements are of the same "<code>class C implements Comparable(C)</code>", type then their compareTo() method is used for ordering.</p>



<p>Because TreeNodes are about twice the size of regular nodes, we use them only when bins contain enough nodes. And when they become too small (due to removal or resizing) they are converted back to plain bins (by using property : UNTREEIFY_THRESHOLD = 6 as explained above). In cases when the hashcodes are well-distributed, tree bins are rarely used.<br></p>



##### Now, the Performance talk&nbsp;!



<p><strong>Best case :</strong>&nbsp;If we have very good hashcode algo implemented, meaning - hashcodes of all the keys are distinct, then the get and put operations run in O(1), which also means a constant time(independent of the number of keys in the map)</p>



<p><strong>Worst case (before java8 ) :</strong>&nbsp;In the linkedlist scenario, if hashcodes of all the keys are same then the operations can take O(n) time, where n = number of keys in the map.</p>



<p><strong>Worst case (Java 8) :</strong> In the Tree scenario, if hashcodes of all the keys are same then the operations can take O(log(n)) time, where n = number of keys in the map.</p>



## Summary



<p>So here we are, we hope now you are confident and know how HashMap works in java.</p>



<p>We tried our best to simplify the explanation, if you feel any difference or you need help in understanding any such thing, then feel free to contact us through email and subscribe to ProgrammerToday.</p>



<hr class="wp-block-separator is-style-dots"/>
