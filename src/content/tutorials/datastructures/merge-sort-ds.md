---
title: "Merge Sort"
slug: "merge-sort-ds"
date: "2020-05-17 22:45:00"
category: "datastructures"
categoryName: "DataStructures"
tags: ["Data Structures", "Merge sort"]
excerpt: ""
---

<p>Merge Sort is a <strong>Divide and Conquer algorithm</strong>. How this works is, it first divides input array in two halves, calls itself for the two halves and then merges the two sorted halves.</p>



### The Idea is :



<p>The mergeSort method should <strong>recursively sort the subarray</strong> array[l..r] i.e. after calling mergeSort(array,l,r) the elements from index l to index r of array should be sorted in ascending order.</p>



### Time complexity :



<p>Time complexity of Merge Sort is <strong>O(nLogn)</strong> in all 3 cases <strong>(worst, average and best)</strong> as merge sort always divides the array into two halves and take linear time to merge two halves.</p>



## MergeSort Code :


<pre>class <span style="color: #0000ff;">MergeSort</span> {<br>	<br>	<span style="color: #339966;">// Main method</span><br>	public static void <strong><span style="color: #0000ff;">main</span></strong>(String args[]) {<br>		int arr[] = { 11, 10, 12, 4, 6, 5 };<br><br>		System.out.println("Given Unsorted Array :");<br>		printArray(arr);<br><br>		MergeSort ob = new MergeSort();<br>		ob.mergeSort(arr, 0, arr.length - 1);<br><br>		System.out.println("\nSorted array :");<br>		printArray(arr);<br>	}<br><br>	<span style="color: #339966;">// The method that sorts arr[l..r] using merge()</span><br>	void <strong><span style="color: #0000ff;">mergeSort</span></strong>(int arr[], int l, int r) {<br>		if (l &lt; r) {<br>			<span style="color: #339966;">// Find the middle point</span><br>			int m = (l + r) / 2;<br><br>			<span style="color: #339966;">// Sort first and second halves</span><br>			mergeSort(arr, l, m);<br>			mergeSort(arr, m + 1, r);<br><br>			<span style="color: #339966;">// Merge the sorted halves</span><br>			merge(arr, l, m, r);<br>		}<br>	}<br><br>	<span style="color: #339966;">/*</span><br><span style="color: #339966;">	 * Merges two subarrays of arr[]. First subarray is arr[left..mid] Second</span><br><span style="color: #339966;">	 * subarray is arr[mid+1..right]</span><br><span style="color: #339966;">	 */</span><br>	void <strong><span style="color: #0000ff;">merge</span></strong>(int arr[], int l, int m, int r) {<br><span style="color: #339966;">		// Find sizes of two subarrays to be merged</span><br>		int size1 = m - l + 1;<br>		int size2 = r - m;<br><br><span style="color: #339966;">		/* Create temp arrays */</span><br>		int Left[] = new int[size1];<br>		int Right[] = new int[size2];<br><br><span style="color: #339966;">		/* Copy data to temp arrays */</span><br>		for (int i = 0; i &lt; size1; ++i)<br>			Left[i] = arr[l + i];<br>		for (int j = 0; j &lt; size2; ++j)<br>			Right[j] = arr[m + 1 + j];<br><br><span style="color: #339966;">		/* Merge the temp arrays */</span><br><br><span style="color: #339966;">		// Initial indexes of first and second subarrays</span><br>		int i = 0, j = 0;<br><br><span style="color: #339966;">		// Initial index of merged subarray array</span><br>		int k = l;<br><br>		while (i &lt; size1 &amp;&amp; j &lt; size2) {<br>			if (Left[i] &lt;= Right[j]) {<br>				arr[k] = Left[i];<br>				i++;<br>			} else {<br>				arr[k] = Right[j];<br>				j++;<br>			}<br>			k++;<br>		}<br><br><span style="color: #339966;">		/* Copy remaining elements of Left[] if any */</span><br>		while (i &lt; size1) {<br>			arr[k] = Left[i];<br>			i++;<br>			k++;<br>		}<br><br><span style="color: #339966;">		/* Copy remaining elements of Right[] if any */</span><br>		while (j &lt; size2) {<br>			arr[k] = Right[j];<br>			j++;<br>			k++;<br>		}<br>	}<br><br>	<span style="color: #339966;">// method to print array of size n</span><br>	static void <strong><span style="color: #0000ff;">printArray</span></strong>(int arr[]) {<br>		for (int i = 0; i &lt; arr.length; ++i)<br>			System.out.print(arr[i] + " ");<br>		System.out.println();<br>	}<br><br>}</pre>


<p><strong>OUTPUT</strong></p>


<pre>Given Unsorted Array :<br>11 10 12 4 6 5 <br><br>Sorted array :<br>4 5 6 10 11 12 </pre>


## Summary



<p>In this tutorial, we saw the concept of merge sorting algorithm and we wrote a recursive merge sorting code in java. I suggest copy this code in your favorite IDE and test it.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
