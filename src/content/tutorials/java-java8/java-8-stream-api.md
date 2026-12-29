---
title: "Java 8 - Stream Api"
slug: "java-8-stream-api"
date: "2019-12-14 07:58:56"
category: "java-java8"
categoryName: "java-java8"
tags: ["java 8", "Java 8 Stream Api"]
excerpt: ""
---

<p>Stream Apis is used to process collections of objects, a stream is a sequence of objects that supports many methods which can be pipelined to get the desired result.</p>



<p class="has-vivid-cyan-blue-color has-text-color" style="font-size:18px"><strong>Difference between Java 8 Stream and same operations perfomed in old java sequential way.</strong></p>



<p>This will help you understand the need of Java 8 stream and its usefulness.</p>



<figure class="wp-block-table"><table><thead><tr><th>Before Java 8 streams</th><th>In Java 8 stream way</th></tr></thead><tbody><tr><td><code>// Sum of number of a list greater than 20<br>private static int sumNumbers(List&lt;Integer&gt; list) {<br>Iterator&lt;Integer&gt; it = list.iterator();<br>int sum = 0; while (it.hasNext()) {<br>int num = it.next();<br>if (num &gt; 20) {<br>sum += num;<br>}<br>}<br>return sum;<br>}</code></td><td><code>// Sum of number of a list greater than 20 private static int sumUsingStream(List&lt;Integer&gt; list) {<br>return list.stream().<br>filter(i -&gt; i &gt; 20).mapToInt(i -&gt; i).sum();<br>}</code></td></tr><tr><td>This is also called&nbsp;<strong>external iteration</strong>&nbsp;because client program is handling the algorithm to iterate over the list.</td><td>Java Stream API to implement&nbsp;<strong>internal iteration</strong>, that is better because java framework is in control of the iteration</td></tr><tr><td>The program is&nbsp;<strong>sequential</strong>&nbsp;in nature, there is no way we can do this in parallel easily and a lot of code to be written for a simple task.</td><td>Internal iteration provides several features such as&nbsp;<strong>sequential</strong>&nbsp;and&nbsp;<strong>parallel</strong>&nbsp;execution, filtering based on the given criteria, mapping etc and at the same time very less lines of code.</td></tr></tbody></table></figure>



## Converting Java Stream to Collection or Array



<ol><li><strong>We can use java Stream collect() method to get List, Map or Set from stream.</strong><br>Example:<br>List&lt;Integer> intList = intStream.collect(Collectors.toList());<br>Map&lt;Integer,Integer> intMap = intStream.collect(Collectors.toMap(i -> i, i -> i+10));</li><li><strong>We can use stream toArray() method to create an array from the stream.</strong><br>Example:<br>Streamt&lt;Integert> intStream = Stream.of(1,2,3,4);<br>Integer[] intArray = intStream.toArray(Integer[]::new);</li><li><strong>We can use Collection stream() to create sequential stream and parallelStream() to create parallel stream.</strong><br>Example:<br>//sequential stream<br>Stream&lt;Integer> sequentialStream = myList.stream();<br>//parallel stream<br>Stream&lt;Integer> parallelStream = myList.parallelStream();</li></ol>



## Java Stream Intermediate Operations



<ol><li><strong>Stream filter() example:</strong> We can use filter() method to test stream elements for a condition and generate filtered list.  <br>List&lt;Integer> myList = new ArrayList&lt;>(); <br>for(int i=0; i&lt;100; i++) <br>myList.add(i); <br>Stream&lt;Integer> sequentialStream = myList.stream(); <br>Stream&lt;Integer> highNums = sequentialStream.filter(p -> p > 90);  //filter numbers greater than 90 <br>System.out.print("High Nums greater than 90="); <br>highNums.forEach(p -> System.out.print(p+" ")); //prints "High Nums greater than 90=91 92 93 94 95 96 97 98 99 "                 </li><li><strong>Stream map() example:</strong> We can use map() to apply functions to an stream. Let’s see how we can use it to apply upper case function to a list of Strings.  <br>Stream&lt;String> names = Stream.of("adc", "f", "kl"); <br>System.out.println(names.map(s -> {     return s.toUpperCase();   }).collect(Collectors.toList())); //prints [ADC, F, KL] </li><li><strong>Stream sorted() example:</strong> We can use sorted() to sort the stream elements by passing Comparator argument.  <br>Stream&lt;String> names2 = Stream.of("aBc", "d", "ef", "123456"); <br>List&lt;String> reverseSorted = names2.sorted(Comparator.reverseOrder()).collect(Collectors.toList()); System.out.println(reverseSorted); // [ef, d, aBc, 123456] <br>Stream&lt;String> names3 = Stream.of("aBc", "d", "ef", "123456"); <br>List&lt;String> naturalSorted = names3.sorted().collect(Collectors.toList()); System.out.println(naturalSorted); //[123456, aBc, d, ef]                 </li><li><strong>Stream flatMap() example:</strong> We can use flatMap() to create a stream from the stream of list. Let’s see a simple example to clear this doubt.  <br>Stream&lt;List&lt;String>> namesOriginalList = Stream.of(   Arrays.asList("Pankaj"),    Arrays.asList("David", "Lisa"),   Arrays.asList("Amit")); //flat the stream from List&lt;String> to String stream <br>Stream&lt;String> flatStream = namesOriginalList.flatMap(strList -> strList.stream()); flatStream.forEach(System.out::println);                 </li></ol>



## Java Stream Terminal Operations



<ol><li><strong>Stream reduce() example:</strong>&nbsp;We can use reduce() to perform a reduction on the elements of the stream, using an associative accumulation function, and return an Optional. Let’s see how we can use it multiply the integers in a stream. 
Stream&lt;Integer&gt; numbers = Stream.of(1,2,3,4,5);
    
Optional&lt;Integer&gt; intOptional = numbers.reduce((i,j) -&gt; {return i*j;});
if(intOptional.isPresent()) 
System.out.println("Multiplication = "+intOptional.get()); //120
                </li><li><strong>Stream count() example:</strong>&nbsp;We can use this terminal operation to count the number of items in the stream. 
Stream&lt;Integer&gt; numbers1 = Stream.of(1,2,3,4,5);
    
System.out.println("Number of elements in stream="+numbers1.count()); //5
                </li><li><strong>Stream forEach() example:</strong>&nbsp;This can be used for iterating over the stream. We can use this in place of iterator. Let’s see how to use it for printing all the elements of the stream. 
Stream&lt;Integer&gt; numbers2 = Stream.of(1,2,3,4,5);
numbers2.forEach(i -&gt; System.out.print(i+",")); //1,2,3,4,5,
              </li><li><strong>Stream match() examples:</strong>&nbsp;Let’s see some of the examples for matching methods in Stream API. 
Stream&lt;Integer&gt; numbers3 = Stream.of(1,2,3,4,5);
System.out.println("Stream contains 4? "+numbers3.anyMatch(i -&gt; i==4));
//Stream contains 4? true

Stream&lt;Integer&gt; numbers4 = Stream.of(1,2,3,4,5);
System.out.println("Stream contains all elements less than 10? "+
                    numbers4.allMatch(i -&gt; i&lt;10));
//Stream contains all elements less than 10? true

Stream&lt;Integer&gt; numbers5 = Stream.of(1,2,3,4,5);
System.out.println("Stream doesn't contain 10? "+numbers5.noneMatch(i -&gt; i==10));
//Stream doesn't contain 10? true
              </li><li><strong>Stream findFirst() example:</strong>&nbsp;This is a short circuiting terminal operation, let’s see how we can use it to find the first string from a stream starting with D. 
Stream&lt;String&gt; names4 = Stream.of("Pankaj","Amit","David", "Lisa");
Optional&lt;String&gt; firstNameWithD = names4.filter(i -&gt; i.startsWith("D")).findFirst();
if(firstNameWithD.isPresent()){
  System.out.println("First Name starting with D="+firstNameWithD.get()); //David
}
              </li></ol>



## Summary



<p>In this article we learnt about Java 8 Stream API, converting stream to various java collections , stream apis various other methods and its examples. We suggest you try it out.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
