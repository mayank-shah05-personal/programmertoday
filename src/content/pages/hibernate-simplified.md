---
title: "Hibernate Simplified"
slug: "hibernate-simplified"
date: "2020-02-03 02:58:53"
type: "page"
---

<p style="font-size:18px">Hibernate is an ORM model framework for applications to interact with the databases.<br>Where ORM stands for Object Relational Mapping.<br>Because of ORM it maps the java object oriented domain model to the relational database.</p>



<blockquote class="wp-block-quote"><p><strong>Hibernate Current stable version is 5.4 compatible with java 11 and JPA 2.2 released in Dec 2019, next version 6 is in development phase</strong>.</p></blockquote>



## Hibernate's Primary features :



<ul><li>Map Java POJO class to Database table</li><li>Map Java Data types to SQL table data types</li><li>Query data using HQL</li><li>Unlike jdbc, need not create Resultset, it handles it automatically</li></ul>



## Mapping



<p style="font-size:18px"><strong>What is mapping ?</strong> - The mapping of JAVA POJO classes with the database tables is called the mapping.</p>



<p style="font-size:18px"><strong>How is it done ?</strong> - It is done either in xml config files or via annotations which is of course the new and simpler way of mapping. </p>



<p style="font-size:18px"><strong>Types of mapping ?</strong> - Mapping in JPA is of many types like, one-to-one, one-to-many, many-to-one, many-to-many and all these mapping can be done via annotations in java pojo classes and internally being handled by hibernate.</p>



## HQL - Hibernate Query Language



<p style="font-size:18px">Hibernate query language is the object oriented version of SQL. It enables a developer to  write database independent queries and hence there is no need to write database specific queries. Read more about HQL here.</p>



## Persistence



<p style="font-size:18px">Hibernate provides simple and easy ways to persist POJO(plain old java objects). Hibernate has different loading ways like Lazy loading and Eager loading. It also has many propagation levels, meaning cascading of operations from one object to the other. Read more about cascading operations here.</p>



## Entity



<p style="font-size:18px">An entity is a standalone object in Hibernate persistent mechanism. It is also a representation of a database table in the form of a POJO class. Read more about entities here.</p>



## Integration with Java and other frameworks



<p style="font-size:18px">Hibernate can be configured and used both with Java and J2EE applications using servlets and other components. It can be easily integrated with Spring framework as well.</p>



## Summary



<p style="font-size:18px">In this article, we learnt about Hibernate, we answered what is hibernate and its features. We read about Mapping, Persistence and Entity in hibernate and also about its integration with Java and J2EE applications.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
