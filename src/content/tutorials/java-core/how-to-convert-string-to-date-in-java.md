---
title: "How to convert String to Date in Java"
slug: "how-to-convert-string-to-date-in-java"
date: "2020-02-04 01:04:00"
category: "java-core"
categoryName: "java-core"
tags: ["java simpledateformat", "java string to date"]
excerpt: ""
---

<p>In this tutorial, we will see how to <strong><code>convert a String into Date in Java</code></strong>, for many developers this is still a challenge so we try to help in making it simple.</p>



```java
// String -> Date
   SimpleDateFormat.parse(String);

// Date -> String
   SimpleDateFormat.format(date);

// In Java 8, String -> Date
   LocalDate localDate = LocalDate.parse(date, formatter);

// In Java 8, Date -> String
   formatter.format(localDate) // DateTimeFormatter
```



<p>Refer to the table below for Date Time letter Patterns :</p>



<figure class="wp-block-table is-style-stripes"><table class=""><tbody><tr><td><strong>Letter</strong></td><td><strong>Description</strong></td><td><strong>Examples</strong></td></tr><tr><td>y</td><td>Year</td><td>2020</td></tr><tr><td>M</td><td>Month in year</td><td>July, 07, 7</td></tr><tr><td>d</td><td>Day in month</td><td>1-31</td></tr><tr><td>E</td><td>Day name in week</td><td>Friday, Sunday</td></tr><tr><td>a</td><td>Am/pm marker</td><td>AM, PM</td></tr><tr><td>H</td><td>Hour in day</td><td>0-23</td></tr><tr><td>h</td><td>Hour in am/pm</td><td>1-12</td></tr><tr><td>m</td><td>Minute in hour</td><td>0-60</td></tr><tr><td>s</td><td>Second in minute</td><td>0-60</td></tr></tbody></table></figure>



<p style="font-size:24px" class="has-text-align-center"><strong><span style="text-decoration: underline;">Examples</span></strong></p>



### 1. String = "7-Jun-2020" to Date "dd-MMM-yyyy"



```java
package com.test.dates;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;

public class DateUtility {

    public static void main(String[] args) {

        SimpleDateFormat formatter = new SimpleDateFormat("dd-MMM-yyyy");

        String dateInString = "7-Jun-2020";

        try {
            Date date = formatter.parse(dateInString);
            System.out.println(date);
            System.out.println(formatter.format(date)); // returns a String

        } catch (ParseException e) {
            e.printStackTrace();
        }
    }
}
```



<p><strong>OUTPUT</strong></p>



```java
Sun Jun 07 00:00:00 IST 2020
07-Jun-2020
```



### 2. String = "07182020" to Date "MMddyyyy"



```java
package com.test.dates;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;

public class DateUtility {

    public static void main(String[] args) {

        SimpleDateFormat formatter = new SimpleDateFormat("MMddyyyy");

        String dateInString = "07182020";

        try {
            Date date = formatter.parse(dateInString);
            System.out.println(date);
            System.out.println(formatter.format(date)); // returns a String

        } catch (ParseException e) {
            e.printStackTrace();
        }
    }
}
```



<p><strong>OUTPUT</strong></p>



```java
Sat Jul 18 00:00:00 IST 2020
07182020
```



### 3. In JAVA 8 using LocalDate API, Convert String "dd/MM/yyyy" to LocalDate "dd/MM/yyyy"



```java
package com.test.dates;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class DateJava8 {

    public static void main(String[] args) {

      DateTimeFormatter formatter = DateTimeFormatter.ofPattern("d/MM/yyyy");

      String date = "18/07/2020";

      LocalDate localDate = LocalDate.parse(date, formatter);

      System.out.println(localDate);

      System.out.println(formatter.format(localDate));
    }
}
```



<p><strong>OUTPUT</strong></p>



```java
2020-07-18
18/07/2020
```



## Summary



<p>In this tutorial, we learnt how to convert String to Date in java using SimpleDateFormat and LocalDate of Java8.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
