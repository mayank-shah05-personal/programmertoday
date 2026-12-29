---
title: "Hibernate Entity Mappings"
slug: "hibernate-entity-mappings"
date: "2020-02-13 06:48:00"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate entity mappings", "Hibernate entity", "one-to-one mapping", "one-to-many mapping", "many-to-one mapping", "many-to-many mapping"]
excerpt: ""
---

<p style="font-size:18px">Now as you you have seen in the previous article how to create an Entity, now let's see how to create relationships between Entities also called as Entity mappings, JPA defines four annotations for defining entities: </p>



<p style="font-size:18px"><strong>1. @OneToOne<br>2. @OneToMany <br>3. @ManyToOne <br>4. @ManyToMany  </strong></p>



## 1. One-to-one relationships



<p>The @OneToOne annotation is used to define a one-to-one relationship between two entities. </p>



<p>For example, you have a table EMPLOYEE and you want to store employee's personal information(such as age, gender and grade) in another table, in that case you create another Entity and map both the entities by @OneToOne mapping, one instance of an Employee Entity class mapped to one instance of EmployeeProfile Entity.</p>



```java
import javax.persistence.*;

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

    @Column(name = "address")
    private String address;
	
    @OneToOne(mappedBy="emp")
    private EmployeeProfile profile;
	...
	
}
```



```java
@Entity
public class EmployeeProfile {
   @Id
   private Integer id;
   private int age;
   private String gender;
   private String grade;
   @OneToOne
   private Employee emp;
   ...
}
```



<p>The JPA provider uses EmployeeProfile's emp field to map EmployeeProfile to Employee. The mapping is specified in the mappedBy attribute in the @OneToOne annotation.</p>



## 2.  One-to-many and many-to-one relationships



<p>The @OneToMany and @ManyToOne annotations facilitate both sides of the same relationship.</p>



<p>Here's an example where one Employee can have multiple Projects and a Project may have many other employees as well.<br>The Employee entity would define a @ManyToMany relationship with Project and the Project Entity would define a @OneToMany relationship with an Employee.</p>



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

	@ManyToOne
    @JoinColumn(name="PROJECT_ID")
    private Project project;
	...
}
```



```java
@Entity
public class Project {
   @Id
   private Integer projectId;
   private String projectDescription;
   private String projectDuration;
   @OneToMany(mappedBy = "project")
   private List<Employee> emp = new ArrayList<>();
   ...
}
```



## 3. many-to-many relationships



<p>Here's a case where an Employee entity has many projects.</p>



```java
@Entity
@Table(name = "EMPLOYEE")
public class Employee {

    @Id @GeneratedValue
    @Column(name = "EMP_ID")
    private int id;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

	@ManyToMany
    @JoinTable(name="EMP_PROJECTS",
    		   joinColumns=@JoinColumn(name="EMP_ID"),
    		   inverseJoinColumns=@JoinColumn(name="PROJECT_ID"))
    private Set<Project> projects = new HashSet<>();
	...
}
```



```java
@Entity
public class Project {
   @Id
   private Integer projectId;
   private String projectDescription;
   private String projectDuration;
  
   @ManyToMany(mappedBy = "projects")
   private Set<Employee> projects = new HashSet<>();
   ...
}
```



<p>In this example, we create a new table, EMP_PROJECTS, with two columns: EMP_ID and PROJECT_ID. Using the joinColumns and inverseJoinColumns attributes tells your JPA framework how to map these classes in a many-to-many relationship. The @ManyToMany annotation in the Employee class references the field in the Project class that manages the relationship; namely the projects property.</p>



## Summary



<p>In this article we looked into the relational mapping between tables or entities in a JPA ORM way.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
