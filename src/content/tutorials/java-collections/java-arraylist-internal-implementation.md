---
title: "Java - ArrayList Internal Implementation"
slug: "java-arraylist-internal-implementation"
date: "2019-12-12 17:52:25"
category: "java-collections"
categoryName: "Java-Collections"
tags: ["Java - ArrayList Internal Implementation"]
excerpt: ""
---

<p>Internally ArrayList in Java uses&nbsp;<code>array</code>&nbsp;to store its element. It’s an&nbsp;<code>Object array</code>&nbsp;which is defined as follows.</p>



<pre class="wp-block-preformatted">transient Object[] elementData;
</pre>



## 1. Very First step : Declaration of ArrayList



<p>When we declare an arraylist, we define a constructor,&nbsp;<code>hence</code>&nbsp;defining a capacity for the arraylist.</p>



<p>If we create Arraylist using Default constructor, then the capacity will be calculated in a way like this, see the code below:</p>



<pre class="wp-block-preformatted">      
public ArrayList() {
  this.elementData = DEFAULTCAPACITY_EMPTY_ELEMENTDATA;
}
</pre>



<p>where&nbsp;<code>DEFAULTCAPACITY_EMPTY_ELEMENTDATA</code>&nbsp;is defined as an empty array, like this, see the code below:</p>



<pre class="wp-block-preformatted">      
private static final Object[] DEFAULTCAPACITY_EMPTY_ELEMENTDATA = {}; 
</pre>



<pre class="wp-block-preformatted">      
private static final int DEFAULT_CAPACITY = 10;
</pre>



<p>If we create Arraylist constructor by passing the capacity, then the&nbsp;<code>capacity will be calculated&nbsp;</code>in a way like this, see the code below:</p>



<pre class="wp-block-preformatted">        
public ArrayList(int initialCapacity) {
  if (initialCapacity &gt; 0) {
      this.elementData = new Object[initialCapacity];
  } else if (initialCapacity == 0) {
      this.elementData = EMPTY_ELEMENTDATA;
  } else {
      throw new IllegalArgumentException("Illegal Capacity: "+
                                        initialCapacity);
  }
}
</pre>



<p><code>See in the code above</code>, the condition&nbsp;<code>if(initialCapacity&gt;0)</code>&nbsp;then it will create an array elementData of size of that very capacity which was passed.</p>



<p><strong>If we create ArrayList from another collection, then elements of passed collection are copied to elementData array.</strong></p>



<pre class="wp-block-preformatted">        
elementData = c.toArray();
</pre>



<p>see the code below:</p>



<pre class="wp-block-preformatted">        
public ArrayList(Collection&lt;? extends E&gt; c) {
  elementData = c.toArray();
  if ((size = elementData.length) != 0) {
      if (elementData.getClass() != Object[].class)
          elementData = Arrays.copyOf(elementData, size, Object[].class);
  } else {
      // replace with empty array.
      this.elementData = EMPTY_ELEMENTDATA;
  }
}
</pre>



<p>If you see in this code above, you will notice that&nbsp;<code>the elementData array(or passed collection)</code>&nbsp;is&nbsp;<code>converted</code>&nbsp;to&nbsp;<code>an array of type Object</code>.<br></p>



## 2. add() : What happens next when you add an element ?



<p><code>The below code gets called.</code></p>



<pre class="wp-block-preformatted">        
public boolean add(E e) {
  ensureCapacityInternal(size + 1);  // Increments modCount!!
  elementData[size++] = e;
  return true;
}
</pre>



<p>which at first ensures the capacity of the arraylist, then adds the elements to the end of the list. If the capacity is exhausted a new array is created with 50% more capacity than the previous one. All the elements are also copied from previous array to new array.</p>



<pre class="wp-block-preformatted">        
private void ensureCapacityInternal(int minCapacity) {
  if (elementData == DEFAULTCAPACITY_EMPTY_ELEMENTDATA) {
      minCapacity = Math.max(DEFAULT_CAPACITY, minCapacity);
  }

  ensureExplicitCapacity(minCapacity);
}  
</pre>



<p>As you can see it’s here that the capacity is actually initialized as 10, if required to set to default.</p>



<pre class="wp-block-preformatted">          
private void ensureExplicitCapacity(int minCapacity) {
  modCount++;

  // overflow-conscious code
  if (minCapacity - elementData.length &gt; 0)
      grow(minCapacity);
} 
  </pre>



<p>From this code, if required, grow() method is called to increase the capacity of the ArrayList.</p>



<pre class="wp-block-preformatted">      
/**
* Increases the capacity to ensure that it can hold at least the
* number of elements specified by the minimum capacity argument.
*
* @param minCapacity the desired minimum capacity
*/
  private void grow(int minCapacity) {
      // overflow-conscious code
      int oldCapacity = elementData.length;
      int newCapacity = oldCapacity + (oldCapacity &gt;&gt; 1);
      if (newCapacity - minCapacity &lt; 0) newCapacity = minCapacity; if (newCapacity - MAX_ARRAY_SIZE &gt; 0)
          newCapacity = hugeCapacity(minCapacity);
      // minCapacity is usually close to size, so this is a win:
      elementData = Arrays.copyOf(elementData, newCapacity);
  }
</pre>



<p>As you can see&nbsp;<code>right shift operator</code>&nbsp;is used to&nbsp;<code>increase the capacity by 50%</code>&nbsp;in the following statement. int newCapacity = oldCapacity + (oldCapacity &gt;&gt; 1);</p>



<p>Also the elementData array is changed to have the new capacity, elements from the old array are also copied to the new array. elementData = Arrays.copyOf(elementData, newCapacity);</p>



<p>So&nbsp;<code>that’s how</code>&nbsp;internally ArrayList keeps on growing dynamically.<br></p>



## 3. remove() : What happens when you remove an element ?



<p>If you remove any element from an array then&nbsp;<code>all the subsequent elements are to be shifted</code>&nbsp;to fill the gap created by the removed element.</p>



<p>See the code below:</p>



<pre class="wp-block-preformatted">        
/**
* Removes the element at the specified position in this list.
* Shifts any subsequent elements to the left (subtracts one from their
* indices).
*/
public E remove(int index) {
    rangeCheck(index);

    modCount++;
    E oldValue = elementData(index);

    int numMoved = size - index - 1;
    if (numMoved &gt; 0)
        System.arraycopy(elementData, index+1, elementData, index,
                        numMoved);
    elementData[--size] = null; // clear to let GC do its work

    return oldValue;
}   
</pre>



<p>So that is how an arraylist <code>grows</code> and <code>reduces</code> in size dynamically.</p>



<p>So here we are, we hope now you are confident and know how to use ArrayList in java.</p>



<p>We tried our best to simplify the explanation, if you feel any difference or you need help in understanding any such thing, then feel free to contact us through email and subscribe to ProgrammerToday.</p>



<hr class="wp-block-separator is-style-dots"/>
