---
title: "Hibernate Cascading Levels"
slug: "hibernate-cascading-levels"
date: "2020-02-13 00:10:19"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate Cascading Levels", "Hibernate entity"]
excerpt: ""
---

<p style="font-size:18px">In Simple terms, Cascading in Hibernate means the propagation of same action(for eg: save, delete, etc.) from Parent to Child level entity.</p>



<p style="font-size:18px">Depending on what type of action to perform there are different cascade types.</p>



<p style="font-size:18px">Let's have a look at an example:</p>



<p><strong>Employee.java Entity Class </strong></p>



```java
@Entity
@Table(name = "EMPLOYEE")
public class Employee {

    @Id @GeneratedValue
    @Column(name = "id")
    private int id;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @OneToMany(cascade=CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name="EMPLOYEE_ID")
    private Set<Project> projects;
	...
}
```



<p><strong>Project.java Entity Class</strong></p>



```java
@Entity
public class Project {
   @Id
   private Integer projectId;
   private String projectDescription;
   private String projectDuration;
  
   @OneToOne (mappedBy="projects",  fetch = FetchType.LAZY)
   private Employee employee;
   ...
}
```



<p>“<code>cascade=CascadeType.ALL</code>”  essentially means that any change  which happens on <code>Employee Entity</code> must cascade to <code>Project Entity</code> as well. If you save an employee, then all associated projects will also be saved into database. If you delete an Employee then all projects associated with that Employee will also be deleted.</p>



<p>But what if we only want to cascade only save operations but not delete operation. Then we need to clearly specify it using correct CascadeType, see the below code.</p>



```java
@OneToMany(cascade=CascadeType.PERSIST, fetch = FetchType.LAZY)
@JoinColumn(name="EMPLOYEE_ID")
private Set<Project> projects;
```



<p>Now only when save() or persist() methods are called using employee instance then only  projects will be persisted. If any other method is called on session, it’s effect will not affect/cascade to projects.</p>



## JPA - Cascade Types



<p>The cascade types supported by the Java Persistence Architecture are as below:</p>



<ol><li><strong>CascadeType.PERSIST</strong>&nbsp;: cascade type&nbsp;<code>presist</code>&nbsp;means that save() or persist() operations cascade to related entities.</li><li><strong>CascadeType.MERGE</strong>&nbsp;: cascade type&nbsp;<code>merge</code>&nbsp;means that related entities are merged when the owning entity is merged.</li><li><strong>CascadeType.REFRESH</strong>&nbsp;: cascade type&nbsp;<code>refresh</code>&nbsp;does the same thing for the refresh() operation.</li><li><strong>CascadeType.REMOVE</strong>&nbsp;: cascade type&nbsp;<code>remove</code>&nbsp;removes all related entities association with this setting when the owning entity is deleted.</li><li><strong>CascadeType.DETACH</strong>&nbsp;: cascade type&nbsp;<code>detach</code>&nbsp;detaches all related entities if a “manual detach” occurs.</li><li><strong>CascadeType.ALL</strong>&nbsp;: cascade type&nbsp;<code>all</code>&nbsp;is shorthand for all of the above cascade operations.</li></ol>



<blockquote class="wp-block-quote"><p>There is no&nbsp;<strong>default cascade type in JPA</strong>. By default no operations are cascaded.</p></blockquote>



## Hibernate - Cascade Types



<p>Now lets understand what is cascade in hibernate in which scenario we use it.</p>



<p>Apart from JPA provided cascade types, there is one more cascading operation in hibernate which is not part of the normal set above discussed, called “<strong>orphan removal</strong>“. This removes an owned object from the database when it’s removed from its owning relationship.</p>



<p>Let’s understand with an example. In our Employee and Project entity example, I have updated them as below and have mentioned “<strong>orphanRemoval = true</strong>” on projects. It essentially means that whenever I will remove a ‘ project from  projects set’ (which means I am removing the relationship between that  project and Employee); the  project entity which is not associated with any other Employee on database (i.e. orphan) should also be deleted.</p>



```java
@Entity
@Table(name = "EMPLOYEE")
public class Employee {

    @Id @GeneratedValue
    @Column(name = "id")
    private int id;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @OneToMany(orphanRemoval = true, mappedBy = "employee")
    private Set<Project> projects;
	...
}
```



## Summary



<p>In this tutorial, we have seen different ways to use cascade type operations in JPA hibernate.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
