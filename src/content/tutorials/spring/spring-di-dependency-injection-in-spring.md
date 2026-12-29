---
title: "Spring DI - Dependency Injection in spring"
slug: "spring-di-dependency-injection-in-spring"
date: "2019-12-11 18:41:20"
category: "spring"
categoryName: "Spring"
tags: ["Spring", "Spring Dependency Injection", "By Constructor", "By Setter method", "Difference between constructor and setter injection"]
excerpt: ""
---

<p>It is the heart of spring framework, it facilitates the idea of keeping classes independent of each other and injecting them wherever required. DI helps decouple your application objects from each other.</p>



## Spring framework provides two ways to inject dependency



<p>1. By Constructor<br>2. By Setter method<br></p>



<p>1. By Constructor Injection</p>



<p> It is achieved when the container invokes the target constructor with the number of arguments. Below is an example where a class is injected to another via constructor by passing the reference as constructor arguments. </p>



```java
/********Mobile class*********/
public class Mobile {
    private Recharge recharge;
    
    public Mobile(Recharge recharge) {}
      System.out.println("Inside Mobile constructor." );
      this.recharge = recharge;
    }
    public void getRecharge() {
      recharge.doRecharge();
    }
    }
}
/********Recharge class*********/			
public class Recharge {}
    public Recharge(){
      System.out.println("Inside Recharge constructor." );
    }
    }
    public void doRecharge() {
      System.out.println("Inside doRecharge." );
    }
    }
}
/********Main class*********/
public class MainApp {
    public static void main(String&#91;] args) {
    ApplicationContext context = new ClassPathXmlApplicationContext("Beans.xml");

    Mobile mb = (Mobile) context.getBean("mobile");
    mb.getRecharge();
    }
}

/********Beans.xml*********/
<?xml version = "1.0" encoding = "UTF-8"?>

<beans xmlns = "http://www.springframework.org/schema/beans"
    xmlns:xsi = "http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation = "http://www.springframework.org/schema/beans
    http://www.springframework.org/schema/beans/spring-beans-3.0.xsd">

    <!-- Definition for Mobile bean -->
    <bean id = "mobile" class = "com.programmertoday.Mobile">
      <constructor-arg ref = "recharge"/>
    </bean>

    <!-- Definition for Recharge bean -->
    <bean id = "recharge" class = "com.programmertoday.Recharge"></bean>

</beans>

OUTPUT:
------
Inside Recharge constructor.
Inside Mobile constructor.
Inside doRecharge.
```



<p>2. By Setter Injection</p>



<p> It is achieved when the container invokes the setter methods on your beans after calling a no-arg constructor or no-arg static factory method to instantiate your bean. </p>



```java
public class TextEditor {
    private SpellChecker spellChecker;

    // a setter method to inject the dependency.
    public void setSpellChecker(SpellChecker spellChecker) {
      System.out.println("Inside setSpellChecker." );
      this.spellChecker = spellChecker;
    }
    // a getter method to return spellChecker
    public SpellChecker getSpellChecker() {
      return spellChecker;
    }
    public void spellCheck() {
      spellChecker.checkSpelling();
    }
}
```



## Difference between constructor and setter injection



<figure class="wp-block-table"><table class=""><thead><tr><th>Factor</th><th>SI(Setter Injection)</th><th>CI(Constructor Injection)</th></tr></thead><tbody><tr><td>Partial dependency</td><td>Can be injected using setter injection, e.g if there is a Bean with 4 properties having 4 args constructor and setter methods, and if you want to pass value for only one property from other class its possible by setter method only.</td><td>Not possible with constructor injection.</td></tr><tr><td>Overriding</td><td>If both the types of DI are present in a file then the SI overrides the CI.</td><td>Less priority over SI</td></tr><tr><td>Easy Changes</td><td>No need to create an instance of a class to change a value using setter injection.</td><td>But using constructor injection one has to create a new bean instance.</td></tr></tbody></table></figure>



## Summary



<p>In this tutorial we learnt about Spring Dependency Injection, two types of dependency injection (constructor and setter) and its difference.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
