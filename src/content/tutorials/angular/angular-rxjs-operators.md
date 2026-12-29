---
title: "Angular - RxJS Operators"
slug: "angular-rxjs-operators"
date: "2020-01-19 13:23:00"
category: "angular"
categoryName: "Angular"
tags: []
excerpt: ""
---

<p>RxJS (Reactive Extensions for JavaScript) is a library for reactive programming using observables that makes it easier to compose asynchronous or callback-based code.</p>



<p>RxJS provides an implementation of the&nbsp;<code>Observable</code>&nbsp;type,  The library also provides utility functions for creating and working with observables. </p>



<p>&nbsp;These utility functions can be used for:</p>



<ul><li>Converting existing code for async operations into observables</li><li>Iterating through the values in a stream</li><li>Mapping values to different types</li><li>Filtering streams</li><li>Composing multiple streams</li></ul>



## RxJS Operators



### 1. of() - Emit variable amount of values in a sequence and then emits a complete notification.



```java
import { of } from 'rxjs';
//emits any number of provided values in sequence
const source = of(1, 2, 3, 4, 5);
//output: 1,2,3,4,5
const subscribe = source.subscribe(val => console.log(val));
```



### 2. Tap() - Transparently perform actions, such as logging.



```java
import { of } from 'rxjs';
import { tap, map } from 'rxjs/operators';

const source = of(1, 2, 3, 4, 5);
// transparently log values from source with 'tap'
const example = source.pipe(
  tap(val => console.log(`BEFORE MAP: ${val}`)),
  map(val => val + 10),
  tap(val => console.log(`AFTER MAP: ${val}`))
);

//'tap' does not transform values
//output: 11...12...13...14...15
const subscribe = example.subscribe(val => console.log(val));
```



<p><strong>OUTPUT</strong></p>



```java
BEFORE MAP: 1
AFTER MAP: 11
11
BEFORE MAP: 2
AFTER MAP: 12
12
BEFORE MAP: 3
AFTER MAP: 13
13
```



### 3. map() - Apply projection with each value from source.



```java
import { from } from 'rxjs';
import { map } from 'rxjs/operators';

//emit (1,2,3,4,5)
const source = from([1, 2, 3, 4, 5]);
//add 10 to each value
const example = source.pipe(map(val => val + 10));
//output: 11,12,13,14,15
const subscribe = example.subscribe(val => console.log(val));
```



<p>OUTPUT</p>



```java
11
12
13
14
15
```



### 4.  debounceTime() -  Discard emitted values that take less than the specified time between output.



```java
import { fromEvent } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';

// elem ref
const searchBox = document.getElementById('search');

// streams
const keyup$ = fromEvent(searchBox, 'keyup');

// wait .5s between keyups to emit current value
keyup$
  .pipe(
    map((i: any) => i.currentTarget.value),
    debounceTime(500)
  )
  .subscribe(console.log);
```



<p>OUTPUT - On every keyup press, it waits for 500 milisec to log in console and discards the button press in between.</p>



<p><strong>Note </strong>:- that in the call stack, it’s&nbsp;<code>Observable.subscribe</code>&nbsp;that kicks everything off. Because observables tend to be lazy, no data will flow through the&nbsp;<code>pipe</code>&nbsp;and&nbsp;<code>map</code>&nbsp;until we&nbsp;<code>subscribe</code>&nbsp;to the observable. </p>



### 5.  startWith() - Returns an Observable that emits the items you specify as arguments before it begins to emit items emitted by the source Observable.



```java
import { of } from 'rxjs';
import { startWith } from 'rxjs/operators';

of(1,2,3)
  .pipe(startWith("first", "second"))
  .subscribe(x => console.log(x));

// OUTPUT ::
//   "first"
//   "second"
//   1
//   2
//   3
```



### 6.  distinctUntilChanged() - Returns an Observable that emits all items emitted by the source Observable that are distinct by comparison from the previous item.



```java
import { of } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';

of(1, 1, 2, 2, 2, 2, 2, 1, 1, 2, 3, 3, 4).pipe(
    distinctUntilChanged(),
  )
  .subscribe(x => console.log(x)); // OUTPUT : 1, 2, 1, 2, 3, 4
```



### 7.  takeUntil() - Emits the values emitted by the source Observable until a notifier Observable emits a value.



```java
import { fromEvent, interval } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

const source1 = interval(1000);
const clicks = fromEvent(document, 'click');
const result = source1.pipe(takeUntil(clicks));
result.subscribe(x => console.log(x));

// OUTPUT:
// It will keep on logging in console number like 0, 1, 2, 3 and so on 
// until a mouse click is seen.
```



<hr class="wp-block-separator is-style-wide"/>



### Pipe()



<p>Unlike&nbsp;tap,<code>map</code>, which are operators,&nbsp;<code>pipe</code>&nbsp;is a method on Observable which is used for composing operators.&nbsp;<code>pipe</code>&nbsp;was introduced to RxJS in v5.5.</p>



<p><strong><span style="text-decoration: underline;">Example </span></strong>: </p>



<p>converting this</p>



```java
of(1,2,3).map(x => x + 1).filter(x => x > 2);
```



<p>into this</p>



```java
of(1,2,3).pipe(
  map(x => x + 1),
  filter(x => x > 2)
);
```



## Summary



<p>In this tutorial we learnt one of the most important topics in RxJS, we learnt RxJs Operators , its usage with examples.<br>Hope you liked it ! </p>



<hr class="wp-block-separator is-style-dots"/>



<p></p>
