---
title: "Hibernate Entity Object States | LifeCycle States"
slug: "hibernate-entity-object-states-lifecycle-states"
date: "2020-02-19 00:05:00"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate Entity Object States", "Hibernate Entity LifeCycle States", "Transient object", "Persistent Object", "Detached Object"]
excerpt: ""
---

<p>Hibernate Entity persistent object can be in four different states transient, persistent, detached.</p>



<p>Hibernate basically works on a java object and that java object when linked with hibernate annotations passes through these states in its complete lifecycle.</p>



<p>Let's look at all the Three lifecycle states:</p>



## 1. Transient Object



<p>An object is transient if it has just been instantiated using the new operator, and it is not associated with a Hibernate Session.</p>



<p>Hibernate will detect any changes made to an object in persistent state and synchronize the state with the database when the unit of work completes.</p>



## 2. Persistent Object



<p>Persistent objects exist in the database, and Hibernate manages the persistence for persistent objects.</p>



## 3. Detached Object



<p>A detached instance is an object that has been in the persistent state, but its Session has been closed. The reference to the object is still valid, of course, and the detached instance might even be modified in this state.</p>



## Summary



<p>In this article we read about the Hibernate Entity Object States or the LifeCycle States, how hibernate maintains the lifecycle of an entity object.<br>I hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
