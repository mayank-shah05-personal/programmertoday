---
title: "Bubble Sort"
slug: "bubble-sort-ds"
date: "2020-05-16 04:34:00"
category: "datastructures"
categoryName: "DataStructures"
tags: ["Data Structures", "Bubble Sort"]
excerpt: ""
---

<p>Bubble Sort is the simplest sorting algorithm that works by repeatedly checking and swapping the next adjacent elements if they are in wrong order.</p>



### Time complexity :



<p><strong>In Average/Worst Case</strong> : it usually takes n number of passes to sort an array and complexity becomes O(n^2)<br><strong>In Best Case</strong> : it takes O(n) time complexity , and it happens only when the array is already sorted.</p>



## Bubble Sort Example :


<pre><span style="color: #339966;">// Java program to implement Bubble Sort </span><br>class <span style="color: #0000ff;">BubbleSortPT</span><br>{ <br>  void bubbleSort(int arr[]) <br>  { <br>    int n = arr.length; <br>    for (int i = 0; i &lt; n-1; i++) <br>    for (int j = 0; j &lt; n-i-1; j++) <br>    if (arr[j] &gt; arr[j+1]) <br>    { <br>     // swap arr[j+1] and arr[i] <br>     int temp = arr[j]; <br>     arr[j] = arr[j+1]; <br>     arr[j+1] = temp; <br>    } <br>  }<br><br><span style="color: #339966;">  /* Prints the array */</span><br>  void <span style="color: #0000ff;">printArray</span>(int arr[]) <br>  { <br>    int n = arr.length; <br>    for (int i=0; i&lt;n; ++i) <br>    System.out.print(arr[i] + " "); <br>    System.out.println(); <br>  }<br><br><span style="color: #339966;">  // Main method to test the above code</span><br>  public static void <span style="color: #0000ff;">main</span>(String args[]) <br>  { <br>    BubbleSortPT ob = new BubbleSortPT(); <br>    int arr[] = {64, 34, 25, 12, 22, 11, 90}; <br><br>    ob.bubbleSort(arr); <br>    System.out.println("Sorted array"); <br>    ob.printArray(arr); <br>  } <br>}</pre>


<p><strong>OUTPUT</strong></p>


<pre>Sorted array<br>11 12 22 25 34 64 90 </pre>


## Summary



<p>In this article we learnt about bubble sort and its time complexities.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
