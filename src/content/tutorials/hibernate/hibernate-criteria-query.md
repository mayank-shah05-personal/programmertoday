---
title: "Hibernate Criteria Query"
slug: "hibernate-criteria-query"
date: "2020-02-13 01:25:36"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate Criteria Query", "HQL"]
excerpt: ""
---

<p style="font-size:18px">Hibernate Criteria Query API lets you create nested, structured query expressions in Java, it gives you an object oriented control over the queries, it provides a compile time syntax check which is not possible with a query language like HQL or SQL.</p>



<pre class="wp-block-preformatted"><strong>Since Hibernate 5.2, the Hibernate Criteria API is deprecated and </strong>
<strong>new development is focused on the JPA Criteria API.</strong></pre>



<p><strong>Hibernate version that We are using here : </strong></p>



```java
<dependency>
     <groupId>org.hibernate</groupId>
     <artifactId>hibernate-core</artifactId>
     <version>5.4.11.Final</version>
</dependency>
```



## Hibernate Criteria Query : Example



<p><strong>Employee Entity </strong></p>



```java
@Entity
@Table(name = "Employee")
public class Employee implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "address")
    private String address;

// getters & setters & toString()
// ...
}
```



<p><strong>Fetch Employees from the Database using Criteria Query</strong></p>



```java
// Criteria Query Example
CriteriaBuilder cb = session.getCriteriaBuilder();
CriteriaQuery<Employee> cr = cb.createQuery(Employee.class);
Root<Employee> root = cr.from(Employee.class);
cr.select(root);

Query criteriaQuery = session.createQuery(cr);
List<Employee> results = query.getResultList();
results.forEach(System.out::println); // print all Employee records
```



<p><strong>Explanation Step by Step :</strong></p>



<ol><li>Create an instance of <em>Session</em> from the <em>SessionFactory</em> object</li><li>Create an instance of C<em>riteriaBuilder</em> by calling the <em>getCriteriaBuilder()</em> method</li><li>Create an instance of <em>CriteriaQuery</em> by calling the <em>CriteriaBuilder</em> <em>createQuery() method</em></li><li>Create an instance of <em>Query</em> by calling the <em>Session</em> <em>createQuery()</em> method</li><li>Call the <em>getResultList()</em> method of the <em>query</em> object which gives us the results</li><li>At last using java 8 for each loop to print the records.</li></ol>



## Summary



<p>In this tutorial, we focused on the basics of Criteria Queries in Hibernate and JPA,<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
