---
title: "Hibernate Named Query"
slug: "hibernate-native-query"
date: "2020-02-16 13:26:48"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate Native Query", "HQL"]
excerpt: ""
---

<p style="font-size:18px">Hibernate Named Queries are created via class-level annotations on entities; normally, the queries apply to the entity in whose source file they occur, but there’s no absolute requirement for this to be true.</p>



<p style="font-size:18px">Named queries are created with the <code><strong>@NamedQueries</strong></code> annotation, which contains an array of <code><strong>@NamedQuery</strong></code> sets; each has a query and a name.</p>



<p><strong><span style="text-decoration: underline;">Example</span> :</strong></p>



```java
@Entity
@Table(name = "Employee")
@NamedQueries({
        @NamedQuery(name = "Employee.findAll", query = "from Employee emp"),
        @NamedQuery(name = "Employee.findByName",
                query = "from Employee emp where emp.firstName=:firstName"),
})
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



<p><strong> Executing above named query&nbsp; :</strong></p>



```java
Query namedQuery = session.getNamedQuery("Employee.findAll");
List<Employee> employees = namedQuery.list();
employees.forEach(System.out::println);
```



## Summary



<p>In this tutorial, we learnt about what is hibernate named query and understood by seeing an example of how to declare a named query.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
