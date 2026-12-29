---
title: "Hibernate Entity"
slug: "hibernate-entity"
date: "2020-02-10 06:18:38"
category: "hibernate"
categoryName: "Hibernate"
tags: ["programmertoday Hibernate", "Hibernate entity"]
excerpt: ""
---

<p><strong>What is an Entity in Hibernate?</strong> An Entity is a representation of a database table in Java POJO class(Plain old java object). </p>



<p>The Java Persistence API (JPA) is a Java specification that bridges the gap between relational databases and object-oriented programming. </p>



### ORM: Object-relational mapping



<p>ORM tools like Hibernate, EclipseLink, and iBatis translate relational database models, including entities and their relationships, into object-oriented models. </p>



### Defining Entities



<p>In order to define an entity, you must create a class that is annotated with the following :<br>1.  <strong>@Entity</strong> :  The <code>@Entity</code> annotation is a <em>marker annotation</em>, which is used to discover persistent entities.<br>2.  <strong>@Table</strong> :  If you wanted to map this entity to another table.</p>



<p>Now mapping Fields to Columns</p>



<p>1.  <strong>@Column</strong> :  You can override the default mapping by using the <code>@Column</code> annotation.<br>2.  <strong>@Id</strong>  :  to designate a field to be the table's primary key.  The primary key is required to be a Java primitive type, a primitive wrapper, such as <code>Integer</code> or <code>Long</code>, a <code>String</code>, a <code>Date</code>, a <code>BigInteger</code>, or a <code>BigDecimal</code>. </p>



<p><strong>Example :</strong></p>



```java
create table EMPLOYEE (
   id INT NOT NULL auto_increment,
   first_name VARCHAR(20) default NULL,
   last_name  VARCHAR(20) default NULL,
   address    VARCHAR(150) default NULL,
   PRIMARY KEY (id)
);
```



<p style="font-size:18px"><span style="text-decoration: underline;"><strong>Entity equivalent</strong> of the above Database Table</span></p>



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

    public Employee() {}

    public int getId() {
        return id;
    }

    public void setId( int id ) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName( String first_name ) {
        this.firstName = first_name;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName( String last_name ) {
        this.lastName = last_name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }
}
```



## Summary



<p>In this section, we learnt how to create a JPA Entity equivalent of a Database Table. Learnt about ORM object relational mapping.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
