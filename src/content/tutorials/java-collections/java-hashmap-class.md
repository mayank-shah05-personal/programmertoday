---
title: "Java - HashMap Class"
slug: "java-hashmap-class"
date: "2019-12-12 17:55:49"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Java - HashMap Class", "Java Hashmap", "Hashmap in java", "contructors in hashmap", "methods in hashmap"]
excerpt: ""
---

<p>It is a java class which provides basic implimentation of Map Interface and stores the data in (key,value) pairs. HashMap is called HashMap because it works on the prinicple of hashing.</p>



<p>Keys are unique and cannot be duplicated, though a value can be mapped to multiple keys meaning it can be duplicated.<br></p>



#### Hierarchy of HashMap class



<pre class="wp-block-preformatted">  public class HashMap&lt;K,V&gt; extends AbstractMap&lt;K,V&gt;
                            implements Map&lt;K,V&gt;, Cloneable, Serializable
  { //implementation }
  </pre>



<p>The HashMap class extends AbstractMap class which implements Map interface.<br></p>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/HashmapHierarchy.png" alt="HashSet Class Hierarchy"/></figure>



#### Few important features of HashMap are:



<ul><li>HashMap is a part of java.util package.</li><li>HashMap doesn’t allow duplicate keys but allows duplicate values.</li><li>HashMap allows null key also but only once and multiple null values.</li><li>HashMap does not guarantee insertion order.</li><li>HashMap is not snychronized, hence it is not thread-safe.</li></ul>



<p><strong>Performance of HashMap depends on 2 parameters:</strong></p>



<ul><li>Initial Capacity</li><li>Load Factor</li></ul>



#### Constructors in HashMap



<p>HashMap provides 4 constructors and access modifier of each is public:</p>



<ul><li><strong>HashMap()</strong>&nbsp;: It is the default constructor which creates an instance of HashMap with initial capacity 16 and load factor 0.75.</li><li><strong>HashMap(int initial capacity)</strong>&nbsp;: It creates a HashMap instance with specified initial capacity and load factor 0.75.</li><li><strong>HashMap(int initial capacity, float loadFactor)</strong>&nbsp;: It creates a HashMap instance with specified initial capacity and specified load factor.</li><li><strong>HashMap(Map map)</strong>&nbsp;: It creates instance of HashMapwith same mappings as specified map.</li></ul>



#### Coding Examples of HashMap



##### 1. Adding Key-Value in a HashMap



<pre class="wp-block-preformatted">import java.util.HashMap;

public class HashMapPutExample
{
  public static void main(String[] args)
  {
      HashMap&lt;Integer, String&gt; map = new HashMap&lt;&gt;();
        
      map.put(1,  "Apple");
      map.put(2,  "Ball");
      map.put(3,  "Cat");
        
      System.out.println(map);
  }
}

</pre>



<p>Output</p>



<pre class="wp-block-preformatted">  {1=Apple, 2=Ball, 3=Cat}
</pre>



##### 2. Get a value from Key and remove a key in a HashMap



<pre class="wp-block-preformatted">public static void main(String[] args)
  {
    HashMap&lt;Integer, String&gt; map = new HashMap&lt;&gt;();
      
    map.put(1,  "Apple");
    map.put(2,  "Ball");
    map.put(3,  "Cat");
    
    String valueOfAKey = map.get(2);
    System.out.println("The value of key : "+valueOfAKey);

    map.remove(2);
    System.out.println("Map after removing key 2 : "+map);
  }

</pre>



<p>Output</p>



<pre class="wp-block-preformatted">  The value of key : Ball
  Map after removing key 2 : {1=Apple, 3=Cat}
</pre>



##### 3. containsKey() and isEmpty() method in HashMap



<pre class="wp-block-preformatted">public static void main(String[] args)
  {
    HashMap&lt;Integer, String&gt; map = new HashMap&lt;&gt;();
      
    map.put(1,  "Apple");
    map.put(2,  "Ball");
    map.put(3,  "Cat");
    
    //will return true if the key is present in hashmap
    System.out.println("is key present in Hashmap : "+map.containsKey(2)); 
    
    // will return false if the map is not empty
    System.out.println("is map empty : "+map.isEmpty()); 
  }
}

</pre>



<p>Output</p>



<pre class="wp-block-preformatted">  is key present in Hashmap : true
  is map empty : false
</pre>



##### 4. Iterate over a HashMap



<pre class="wp-block-preformatted">public static void main(String[] args)
  {
    HashMap&lt;Integer, String&gt; map = new HashMap&lt;&gt;();
      
    map.put(1,  "Apple");
    map.put(2,  "Ball");
    map.put(3,  "Cat");

    System.out.println("**** Iterate over keys using keySet() ****");

    Iterator&lt;Integer&gt; keySetIterator = map.keySet().iterator();
      
    while (keySetIterator.hasNext())
    {
        Integer key = keySetIterator.next();
        String value = map.get(key);
          
        System.out.println("The key is : " + key + ", and value is : " + value );
    }
      
    System.out.println("**** Iterate over entries set ****");
      
    Iterator&lt;Entry&lt;Integer, String&gt;&gt; entrySetIterator = map.entrySet().iterator();
      
    while (entrySetIterator.hasNext())
    {
        Entry&lt;Integer, String&gt; entry = entrySetIterator.next();
          
        System.out.println("The key is : " + entry.getKey() + ", and value is : " +
                           entry.getValue() );
     }
  }

</pre>



<p>Output</p>



<pre class="wp-block-preformatted">**** Iterate over keys using keySet() ****
The key is : 1, and value is : Apple
The key is : 2, and value is : Ball
The key is : 3, and value is : Cat
 
**** Iterate over entries set ****
The key is : 1, and value is : Apple
The key is : 2, and value is : Ball
The key is : 3, and value is : Cat
</pre>



#### Methods in HashMap Class



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>Method</th><th>Description</th></tr></thead><tbody><tr><td>1</td><td>void clear()</td><td>Removes all the key-value pairs from the HashMap.</td></tr><tr><td>2</td><td>Object clone()</td><td>Returns a shallow copy of the specified HashMap.</td></tr><tr><td>3</td><td>boolean containsKey(Object key)</td><td>Returns true or false based on whether the specified key is found in the map or not.</td></tr><tr><td>4</td><td>boolean containsValue(Object Value)</td><td>It is Similar to containsKey() method, it looks for the specified value instead of key.</td></tr><tr><td>5</td><td>boolean isEmpty()</td><td>Checks whether the map is empty.</td></tr><tr><td>6</td><td>Object put(Key k, Value v)</td><td>Inserts key-value pair into the HashMap.</td></tr><tr><td>7</td><td>void putAll(Map m)</td><td>copies all the elements of a map to the another specified map.</td></tr><tr><td>8</td><td>int size()</td><td>returns the size of the map which is equal to the number of key-value pairs stored in the HashMap.</td></tr><tr><td>9</td><td>Object get(Object key)</td><td>returns the value for the specified key in the HashMap.</td></tr><tr><td>10</td><td>Collection values()</td><td>returns a collection of all values in the map.</td></tr><tr><td>11</td><td>Value remove(Object key)</td><td>removes the key-value pair for the specified key.</td></tr><tr><td>12</td><td>Set keySet()</td><td>returns the Set of the all keys stored in the HashMap.</td></tr></tbody></table></figure>



#### Difference between HashMap and HashTable |&nbsp;when to you use what ?



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>HashMap</th><th>HashTable</th></tr></thead><tbody><tr><td>1</td><td>HashMap is non synchronized. It is not-thread safe and can’t be shared between many threads without proper synchronization code</td><td>Hashtable is synchronized. It is thread-safe and can be shared with many threads.</td></tr><tr><td>2</td><td>HashMap allows one null key and multiple null values.</td><td>Hashtable doesn’t allow any null key or value.</td></tr></tbody></table></figure>



<p>HashMap is generally preferred over HashTable if thread synchronization is not needed.</p>



<hr class="wp-block-separator is-style-dots"/>
