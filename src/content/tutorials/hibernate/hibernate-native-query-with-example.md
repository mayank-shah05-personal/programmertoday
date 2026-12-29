---
title: "Hibernate Native Query with example"
slug: "hibernate-native-query-with-example"
date: "2020-02-18 10:16:46"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate Native Query with example", "Hibernate Native Query", "HQL"]
excerpt: ""
---

<p>You can express a query in SQL, using createSQLQuery() and let Hibernate manage the mapping from result sets to objects.</p>



<p>Although we should use HQL wherever possible but there could be a few reasons where you want to use native SQL funtionalities, such as :</p>



<ol><li>Calling stored procedures</li><li>Calling stored functions</li><li>DB support some special features which are not present in HQL</li></ol>



<p class="has-text-color has-medium-font-size has-vivid-cyan-blue-color"><strong>How to write a native query in hibernate ?</strong></p>



<p>You can specify all properties on an object with <strong>{objectname.*}</strong>, or you can specify the aliases directly with <strong>{objectname.property}</strong>.</p>



<pre class="wp-block-preformatted"><strong>public SQLQuery createSQLQuery(String queryString) throws </strong>
                                                                                                   <strong>HibernateException</strong></pre>



### If using Oracle DB:   using ROWNUM



```java
List emps = session.createSQLQuery("SELECT {emp.*} FROM Employee 
                {emp} WHERE ROWNUM<10")
                .addEntity("emp", Employee.class)
                .list();
        System.out.println("Native Query result list :: "+emps);
```



### If using mySql DB:   using LIMIT



```java
List emps = session.createSQLQuery("SELECT {emp.*} FROM Employee 
                {emp} LIMIT 10")
                .addEntity("emp", Employee.class)
                .list();
        System.out.println("Native Query result list :: "+emps);
```



### Output



```java
Native Query result list ::
[Employee{id=2, firstName='Mak', lastName='S', address='mak@pt.com'}, 
Employee{id=3, firstName='Mak', lastName='S', address='mak@pt.com'},  
Employee{id=4, firstName='mak', lastName='robins', address='NA'}]
```



## Summary



<p>In this article, we looked into Hibernate Native Query with some example, the reason why to use native query and when to use it.<br>I hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
