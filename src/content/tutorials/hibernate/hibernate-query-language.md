---
title: "Hibernate Query Language | HQL examples"
slug: "hibernate-query-language"
date: "2020-02-15 13:24:31"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate Query Language", "HQL"]
excerpt: ""
---

<p style="font-size:18px">Hibernate Query Language a.k.a HQL is a query language which deals directly with the persistent entity object instead of the database table directly.</p>



<p>In this section we will see what is hibernate query language, syntax to write various kinds of HQL like Select, updates, insert, delete.</p>



## Syntax



```java
Query query=session.createQuery("HQL query comes here....Example.... 
FROM Employee set age=:age where name=:name");
```



## 1. SELECT Query



<p>You can write it as "Select * from employee" or as "From Employee".</p>



<p> <strong>Example:</strong> </p>



```java
Query query = session.createQuery("From Employee");
List<Employee> list = query.getResultList();
```



## 2. Update Query



<p> <strong>Example:</strong> </p>



```java
Query query=session.createQuery("update Employee 
                                set age=:age where name=:name");
query.setInteger("age", 30);
query.setString("name", "John Doe");
int result=query.executeUpdate();
System.out.println("Rows affected: " + result);
```



## 3. Insert Query



<p> <strong>Example:</strong> </p>



```java
String hql = "INSERT INTO Employee(firstName, lastName, address)"
           + "SELECT firstName, lastName, address FROM old_employee"
           + "where id=:id";
Query query = session.createQuery(hql);
query.setString("id", 101);
int result = query.executeUpdate();
System.out.println("Rows affected: " + result);
```



## 4. Delete Query



<p> <strong>Example:</strong> </p>



```java
String hql = "DELETE FROM Employee "  + 
             "WHERE id = :emp_id";
Query query = session.createQuery(hql);
query.setParameter("emp_id", 101);
int result = query.executeUpdate();
System.out.println("Rows affected: " + result);
```



## 5. Pagination in HQL Query



<p>Two methods to set the start and end positions.</p>



<p><strong>Query setFirstResult(int startPosition)</strong> : start index position<br><strong>Query setMaxResults(int maxResult)</strong> : number of results from the index set above</p>



<p><strong>Example:</strong></p>



```java
String hql = "FROM Employee";
Query query = session.createQuery(hql);
query.setFirstResult(5);
query.setMaxResults(10);
List results = query.list();
```



## 6. Aggregate functions in HQL Query



<p>The aggregate functions available in HQL includes the following:</p>



<ol><li><code>avg(property name)</code>: The average of a property’s value.</li><li><code>count(property name or *)</code>: The number of times a property occurs in the results.</li><li><code>min(property name)</code>: The minimum value of the property values.</li><li><code>max(property name)</code>: The maximum value of the property values.</li><li><code>sum(property name)</code>: The sum total of the property values.</li></ol>



<p><strong>Example:</strong></p>



```java
String hql = "SELECT count(distinct Emp.firstName) FROM Employee Emp";
Query query = session.createQuery(hql);
List results = query.list();
```



## Summary



<p>In this tutorial we learnt how to write HQL(hibernate query language) which is simple, easy for java developers. We went through CRUD operations syntax and examples in HQL, then went through the pagination and aggregate functions with examples.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
