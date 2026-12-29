---
title: "Java Collection Framework"
slug: "java-collection-framework"
date: "2019-12-12 03:08:39"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Java Collection", "Java Collection Interface", "Java Collection methods"]
excerpt: ""
---

<p>Collection is a group of seperate objects represented as a single unit and collection framework is an architecture for representing and manipulating the collections.</p>



<p>Collection framework defines several interfaces,d Few of them are :</p>



<ul><li>Collection Interface</li><li>List Interface</li><li>Set Interface</li><li>Queue Interface</li></ul>



<p>Map Interface(though not exactly part of framework)</p>



<p>Few of the methods declared in the collection interface and overriden by the child classes</p>



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>Method</th><th>Usage</th></tr></thead><tbody><tr><td>1</td><td>public boolean add(E e), addAll(Collection&lt;? extends E&gt; c)</td><td>It is used to insert an element in this collection, the other is used to Insert one collection into another.</td></tr><tr><td>2</td><td>public boolean remove(Object element), removeAll(Collection&lt;?&gt; c)</td><td>used to delete an element, other is used to delete all elements of the collection</td></tr><tr><td>3</td><td>public int size()</td><td>returns total number of elements in the collection</td></tr><tr><td>4</td><td>public boolean contains(Object element)</td><td>used to search an element in the collection</td></tr><tr><td>5</td><td>public int size()</td><td>returns total number of elements in the collection</td></tr><tr><td>6</td><td>public Iterator iterator()</td><td>returns an iterator</td></tr><tr><td>7</td><td>public boolean isEmpty()</td><td>check collection for empty</td></tr><tr><td>8</td><td>public int hashCode()</td><td>returns hashcode of the collection</td></tr></tbody></table></figure>



## Iterable Interface



<p>Few of the methods declared in the collection interface and overriden by the child classes</p>



<p>The Iterable interface is the root interface for all the collection classes. The Collection interface extends the Iterable interface and therefore all the subclasses of Collection interface also implement the Iterable interface.</p>



<p>It has only one abstract method:<br></p>



<pre class="wp-block-preformatted"> Iterator iterator() : </pre>



<p>and returns the iterator over the elements of type T. </p>



<hr class="wp-block-separator is-style-dots"/>
