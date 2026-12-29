---
title: "Hibernate Interceptors with Example"
slug: "hibernate-interceptors-with-example"
date: "2020-02-18 01:27:38"
category: "hibernate"
categoryName: "Hibernate"
tags: ["Hibernate Interceptors", "Custom hibernate interceptor", "hibernate interceptor example", "Latest hibernate interceptor example"]
excerpt: ""
---

<p>In Hibernate, interceptors are used to inspect the changes in entity’s property values before they are written and after they are read from a database.</p>



<p class="has-normal-font-size">You can use the Hibernate interceptor to perform the various operations such as logging, auditing, profiling etc.</p>



## 1. Registering Interceptors



<p style="font-size:18px" class="has-text-color has-vivid-red-color">In Hibernate, an interceptor can either be <code>Session</code>-scoped or <code>SessionFactory</code>-scoped.</p>



<p>1. <code>Session</code>-scoped interceptors are used when a Session is opened. The following code snippet shows how to add an interceptor to a <code>Session</code>. </p>



```java
Session session = HibernateUtil.getSessionFactory()
	.withOptions()
	.interceptor(new MyLogInterceptor())
	.openSession();
```



<p>2. <code>SessionFactory</code>-scoped or global interceptors are used when <code>SessionFactory</code> is configured and these interceptors will be applied to applied to all <code>Session</code> opened from that <code>SessionFactory</code>. The following code snippet shows how to add an interceptor to a <code>SessionFactory</code>.</p>



```java
SessionFactory sessionFactory = metadata.getSessionFactoryBuilder()
	.applyInterceptor(new MyLogInterceptor())
	.build();
```



## 2. How to Create Hibernate Interceptors?



<p>There are two ways of defining interceptors:</p>



<pre class="wp-block-preformatted">1. <strong>implementing the <em>org.hibernate.Interceptor </em></strong>interface
2. <strong>extending the <em>org.hibernate.EmptyInterceptor</em></strong> class </pre>



<p>There are around 14 callback methods which the interceptor provides for us to override and use.</p>



<p>Some of them are onLoad, onDelete, onSave, onFlushDirty, findDirty, etc</p>



<p><strong>If you are creating your interceptor implementing the Interceptor interface then you may need to override all the methods provided.</strong></p>



<p><strong>Instead of implementing this interface directly, it is usually better to extend EmptyInterceptor and override only the callback methods of interest.</strong></p>



## 3. Example Hibernate Interceptor



### 1. Create Interceptor Class



<p>By extending EmptyInterceptor Class</p>



```java
import com.pt.entities.Employee;
import org.hibernate.EmptyInterceptor;
import org.hibernate.type.Type;
import java.io.Serializable;

public class MyLogInterceptor extends EmptyInterceptor {

    public boolean onSave(Object entity, Serializable id, Object&#91;] state,
                          String&#91;] propertyNames, Type&#91;] types) {
        if (entity instanceof Employee) {
            Employee emp = (Employee) entity;
            System.out.println(emp.toString());
        }
        return super.onSave(entity, id, state, propertyNames, types);
    }
}
```



### 2. Employee Entity looks like this



<p>Create your own set of Entity class like this.</p>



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



### 3. Create HibernateUtility Class - to create session a session factory



<p>Below is the code of HibernateUtility Class - in this we are creating a sessionfactory and registering our Employee Enitity class.</p>



```java
package com.pt.standalone;

import com.pt.entities.Employee;
import org.hibernate.SessionFactory;
import org.hibernate.boot.Metadata;
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;
import org.hibernate.cfg.Environment;

import java.util.HashMap;
import java.util.Map;

public class HibernateUtility {

    private static StandardServiceRegistry registry;
    private static SessionFactory sessionFactory;

    public static SessionFactory getSessionFactory() {
        if (sessionFactory == null) {
            try {

                // Create registry builder
                StandardServiceRegistryBuilder registryBuilder = new StandardServiceRegistryBuilder();

                // Hibernate settings equivalent to hibernate.cfg.xml's properties
                Map<String, String> settings = new HashMap<>();
                settings.put(Environment.DRIVER, "com.mysql.cj.jdbc.Driver");
                settings.put(Environment.URL, "jdbc:mysql://localhost:3306/testdb");
                settings.put(Environment.USER, "root");
                settings.put(Environment.PASS, "root");
                settings.put(Environment.DIALECT, "org.hibernate.dialect.MySQL57Dialect");

                // Apply settings
                registryBuilder.applySettings(settings);

                // Create registry
                registry = registryBuilder.build();

                // Create MetadataSources
                MetadataSources sources = new MetadataSources(registry).addAnnotatedClass(Employee.class);

                // Create Metadata
                Metadata metadata = sources.getMetadataBuilder().build();

                // Create SessionFactory

                sessionFactory = metadata.getSessionFactoryBuilder().build();
            } catch (Exception e) {
                e.printStackTrace();
                if (registry != null) {
                    StandardServiceRegistryBuilder.destroy(registry);
                }
            }
        }
        return sessionFactory;
    }

    public static void shutdown() {
        if (registry != null) {
            StandardServiceRegistryBuilder.destroy(registry);
        }
    }
}
```



### 4. Run - main method Class



<p>Now run the main class.</p>



```java
import com.pt.entities.Employee;
import org.hibernate.Session;

public class TestHB {

    public static void main(String&#91;] args) {

        Session session = HibernateUtility.getSessionFactory().withOptions().
                interceptor(new MyLogInterceptor()).openSession();
        session.beginTransaction();
        
        System.out.println("Save Employee...");

        // saving an object
        Employee emp = new Employee(10,"mak","robins","NA");
        session.save(emp);
  }
}
```



### 5. Output



```java
Save Employee...
Employee{id=10, firstName='mak', lastName='robins', address='NA'}
```



## Summary



<p>In this article, we learnt about Hibernate Interceptors, how to create hibernate interceptors, its various uses and a working example.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
