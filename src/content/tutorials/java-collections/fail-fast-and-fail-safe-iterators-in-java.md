---
title: "Fail-fast and Fail-safe iterators in java"
slug: "fail-fast-and-fail-safe-iterators-in-java"
date: "2020-03-18 18:27:00"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Fail fast and Fail safe iterators in java", "Difference between fail-fast and fail-safe iterators", "example of fail-safe iterator", "example of fail-fast iterator"]
excerpt: ""
---

<p>Iterators are used to iterate or traverse over collections in java. The iterators can be fail-fast and fail-safe.<br><em><strong>Fail-fast</strong></em> iterators throw exceptions at runtime (called the ConcurrentModificationException) if the collection is being modified while iterating over it.<br><strong><em>Fail-safe</em></strong> iterators are those which do not throw exception if being modified while iterating because they work over the clone of the collection rather than working on the actual collection.</p>



<blockquote class="wp-block-quote is-style-default"><p>Iterator which iterate on <strong>HashMap</strong>, <strong>ArrayList </strong>classes are some examples of fail-fast Iterator.<br>Iterator which iterate on <strong>ConcurrentHashMap</strong>, <strong>CopyOnWriteArrayList </strong>classes are examples of fail-safe Iterator.</p></blockquote>



### Understand with an Example !



## 1. Example of Fail-fast iterator



```java
import java.util.ArrayList;
import java.util.Iterator;

public class FailFastIteratorTest {

public static void main(String[] args) {
	ArrayList<String> list = new ArrayList<>();
	list.add("john1");
	list.add("john2");
	list.add("john3");
	list.add("john4");
	list.add("john5");

	System.out.println(list);

	Iterator<String> iterator = list.iterator();
	while (iterator.hasNext()){
		if(iterator.next().equals("john3"))
		{
			list.remove("john3");
		}
	}
	System.out.println(list);
 }
}
```



<p><strong>OUTPUT</strong></p>



```java
[john1, john2, john3, john4, john5]
Exception in thread "main" java.util.ConcurrentModificationException
	at java.util.ArrayList$Itr.checkForComodification(ArrayList.java:909)
	at java.util.ArrayList$Itr.next(ArrayList.java:859)
```



<p><strong><span style="text-decoration: underline;">Problem</span></strong></p>



<p>The problem here is that you are trying to remove an element "john3" from the list while iterating over it therefore this will lead to <strong>ConcurrentModificationException</strong>.</p>



<p><strong><span style="text-decoration: underline;">How to overcome it ?</span></strong></p>



<p>So instead of <strong>list.remove("john3")</strong> use <strong>iterator.remove()</strong> method in the condition</p>



```java
while (iterator.hasNext()){
	if(iterator.next().equals("john3"))
	{
		iterator.remove();
	}
}
```



<p><strong>OUTPUT</strong></p>



```java
[john1, john2, john3, john4, john5]
[john1, john2, john4, john5]
```



<p>Using iterator's remove() method you will not get any such Exception.</p>



#### Important Fact :



<ol><li>If you wish to use iterators for traversing a collection and then you intend to remove elements from that collection while iteration, then prefer using iterators remove() method as it doesn't throw ConcurrentModificationException.</li><li>There is another way to avoid exception, use fail-safe iterator collections instead, we will look into it below.</li></ol>



## 2. Example of Fail-safe iterator



<p>As we read earlier, the fail-safe iterators do not throw concurrent modification exception because they work or iterate on the clone of the collection and not <br>on the actual.</p>



<p><strong>But, There are a couple of drawbacks:</strong></p>



<ol><li>Fail safe iterators does not always guarantee updated data, after the iterator is made if any modification is done on the collection will not reflect in the iterator as it works on the clone.</li><li>One overhead is of memory and time used in creating a clone of collection to work on.</li></ol>



<p>I. <strong><span style="text-decoration: underline;">Example of CopyOnWriteArrayList</span></strong> :</p>



```java
import java.util.Iterator;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class FailSafeIteratorTest {

    public static void main(String[] args) {

        List<String> list = new CopyOnWriteArrayList<>();
        list.add("john1");
        list.add("john2");
        list.add("john3");
        list.add("john4");
        list.add("john5");

        System.out.println(list);

        Iterator<String> iterator = list.iterator();
        while (iterator.hasNext()) {
            if (iterator.next().equals("john3")) {
                list.remove("john3");
            }
        }
        System.out.println(list);
    }
}
```



<p><strong>OUTPUT</strong></p>



```java
[john1, john2, john3, john4, john5]
[john1, john2, john4, john5]
```



<p>Here you will observe, on using fail safe iterator on CopyOnWriteArrayList it will not throw any exception.</p>



<p>II. <strong><span style="text-decoration: underline;">Example of ConcurrentHashMap</span> :</strong></p>



```java
import java.util.Iterator;
import java.util.concurrent.ConcurrentHashMap;

public class FailSafeIteratorTest {

    public static void main(String[] args) {

        ConcurrentHashMap<Integer,String> map = new ConcurrentHashMap<>();
        map.put(1,"one");
        map.put(2,"two");
        map.put(3,"three");
        map.put(4,"four");

        System.out.println(map);

        Iterator<Integer> iterator = map.keySet().iterator();
        while (iterator.hasNext()) {
            int key = iterator.next();
            System.out.println(key + " : " + map.get(key));
            map.put(5,"five");
        }
        System.out.println(map);
    }
}
```



<p><strong> OUTPUT</strong></p>



```java
{1=one, 2=two, 3=three, 4=four}
1 : one
2 : two
3 : three
4 : four
5 : five
{1=one, 2=two, 3=three, 4=four, 5=five}
```



<p>Here you will observe, on using fail safe iterator on ConcurrentHashMap it will not throw any exception.</p>



## 3. Difference between Fail-fast and Fail-safe iterators



<figure class="wp-block-table is-style-stripes"><table class=""><tbody><tr><td><strong>Fail-fast Iterator</strong></td><td><strong>Fail-safe Iterator</strong></td></tr><tr><td>This kind of iterator throws ConcurrentModificationException when iterating over a collection.</td><td>This kind of iterator does not throw Exception when iterating over a collection.</td></tr><tr><td>It iterates on the original collection.</td><td>It iterates over the copy of original collection and not on the actual collection.</td></tr><tr><td>There is no extra memory and time overhead like fail safe iterators as they operate on actual collection.</td><td>It has an overhead of extra memory and time as it works over the copy of actual collection.</td></tr><tr><td>Examples are HashMap, ArrayList.</td><td>Examples are ConcurrentHashMap, CopyOnWriteArrayList</td></tr></tbody></table></figure>



## 4. How Iterators work internally ?



<p>Initially in the internal implementation a variable called <strong>expectedModCount </strong>is equal to <strong>modCount </strong>which is <strong>zero</strong>.</p>



```java
int expectedModCount = modCount;
```



<p>If there is any change done in the collection, the modCOunt will change and then an exception is thrown, by calling a method <strong>checkForComodification</strong>().</p>



```java
final void checkForComodification() {
     if (modCount != expectedModCount)
	throw new ConcurrentModificationException();
}
```



## Summary



<p>In this article we learnt about Fail-fast and Fail-safe iterators, we also learnt them with examples, it's differences and internal working.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
