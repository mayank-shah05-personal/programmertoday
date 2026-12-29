---
title: "Spring - Transaction Management in Spring"
slug: "spring-transaction-management-in-spring"
date: "2019-12-11 18:46:47"
category: "spring"
categoryName: "Spring"
tags: ["Spring Transaction Management", "Spring", "Spring ACID properties"]
excerpt: ""
---

<p>A database transaction&nbsp;<strong>is a sequence of actions</strong>&nbsp;that are treated as a&nbsp;<strong>single unit</strong>&nbsp;of work. These actions should either complete entirely or take no effect at all. Transaction management is an important part of RDBMS-oriented enterprise application to ensure data integrity and consistency.<br>The concept of transactions can be described with the following four key properties described as&nbsp;<strong>ACID</strong>&nbsp;−<br></p>



<p><strong>Atomicity</strong>&nbsp;− A transaction should be treated as a single unit of operation, which means either the entire sequence of operations is successful or unsuccessful.<br></p>



<p><strong>Consistency</strong>&nbsp;− This represents the consistency of the referential integrity of the database, unique primary keys in tables, etc.<br></p>



<p><strong>Isolation</strong>&nbsp;− There may be many transaction processing with the same data set at the same time. Each transaction should be isolated from others to prevent data corruption.<br></p>



<p><strong>Durability</strong>&nbsp;− Once a transaction has completed, the results of this transaction have to be made permanent and cannot be erased from the database due to system failure.<br></p>



## Summary



<p>In this tutorial we learnt about Spring Transaction Management and the principle of ACID properties it follows.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
