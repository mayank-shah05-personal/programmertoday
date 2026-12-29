---
title: "Spring Boot Annotations"
slug: "spring-boot-annotations"
date: "2019-12-11 18:51:46"
category: "springboot"
categoryName: "SpringBoot"
tags: ["Springboot annotations", "@SpringBootApplication", "@EnableAutoConfiguration", "@Configuration", "@ComponentScan", "@AutoConfigureBefore", "@AutoConfigureAfter", "@AutoConfigureOrder", "Condition annotations"]
excerpt: ""
---

<p>Spring boot has made configuration of spring and it’s dependencies really very easy with autoconfigure feature, most of the annotations are placed in the packages below.</p>



<blockquote class="wp-block-quote"><p>org.springframework.boot.autoconfigure &amp;<br>org.springframework.boot.autoconfigure.condition</p></blockquote>



<p>Below you will see a few of the most used spring boot annotations :<br></p>



## <a href="https://programmertoday.com/spring-boot-rest-api-example-hello-world/">1. @SpringBootApplication</a>



<hr class="wp-block-separator"/>



<p>This annotation is basically used on the class with main method, to mark the class as the main class of the application.</p>



<pre class="wp-block-preformatted">import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
class EmployeeApplication {
  
    public static void main(String[] args) {
        SpringApplication.run(EmployeeApplication.class, args);
    }
}
        </pre>



<p>The @SpringBootApplication annotation encapsulates @EnableAutoConfiguration, @Configuration and @ComponentScan annotations. Which enables their respective functionalities as well.<br></p>



## 2. @SpringBootApplication



<hr class="wp-block-separator"/>



<p>This annotation enables auto-configuration of the Spring Application Context, with the help of this annotation, spring attempts to look for beans that we are likely to add based on the presence of predefined classes in classpath.</p>



<p>For example, if we have embedded tomcat jar on the classpath, we are likely to want a&nbsp;<code>TomcatServletWebServerFactory</code>.</p>



<pre class="wp-block-preformatted">@Configuration
@EnableAutoConfiguration
@Import({ MyConfig1.class, MyConfig2.class })
public class EmployeeApplication {

  public static void main(String[] args) {
      SpringApplication.run(EmployeeApplication.class, args);
  }

}     
       </pre>



## 3. @Configuration



<hr class="wp-block-separator"/>



<p>It indicates that a class provides Spring Boot application configuration.<br></p>



## 4. @ComponentScan



<hr class="wp-block-separator"/>



<p>Explicitly used with spring, but default in spring-boot. It scans all the Beans inside the package mentioned.</p>



<p>The @ComponentScan annotation is used with the @Configuration annotation to tell Spring the packages to scan for annotated components. @ComponentScan also used to specify base packages and base package classes using thebasePackageClasses or basePackages attributes of @ComponentScan.</p>



<p>See below an example</p>



<pre class="wp-block-preformatted">package com.programmertoday.base;
import com.programmertoday.SampleBean;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
  
@Configuration
@ComponentScan(basePackages = {
        "com.programmertoday.samplepackage1",
        "com.programmertoday.samplepackage2",
        "com.programmertoday.samplepackage3"
    },
    basePackageClasses = SampleBean.class)
public class EmployeeApplication {
    public static void main(String[] args) {
        ApplicationContext context = SpringApplication.
        run(EmployeeApplication.class, args);
        System.out.println("Contains SampleBean  : " + context.containsBeanDefinition("SampleBean"));
      }
}

package com.programmertoday.samplepackage1;
import org.springframework.stereotype.Component;
@Component("SampleBean")
public class SampleBean{
}

OUTPUT
Contains SampleBean  : true 
       </pre>



## 5. @AutoConfigureBefore, @AutoConfigureAfter, @AutoConfigureOrder



<hr class="wp-block-separator"/>



<p>We can use the @AutoConfigureAfter or @AutoConfigureBefore annotations if our configuration needs to be applied in a specific order (like before after any other configuration). Write the annotation above the current Bean where you want to apply this order of application of configuration.</p>



<pre class="wp-block-preformatted">@Configuration
@AutoConfigureAfter(Cache1.class)
@ConditionalOnBean(CacheManager.class)
@ConditionalOnClass(CacheStatisticsProvider.class)
public class Cache2
{
    @Bean
    public SampleBean returnNewBean(){
        return new SampleBean ();
    }
}             
       </pre>



## 6. Condition annotations



<hr class="wp-block-separator"/>



<p>It allows to register a bean only when the condition meets. When we write our custom auto-configurations, we want Spring to use them conditionally. We can achieve this with conditional annotations.</p>



<ol><li><strong>@ConditionalOnBean and @ConditionalOnMissingBean</strong>&nbsp;: former means if bean is present , the latter means the if the bean is not present.</li><li><strong>@ConditionalOnClass and @ConditionalOnMissingClass</strong>&nbsp;: These annotations let configuration classes be included based on the presence or absence of specific classes.</li><li><strong>@ConditionalOnNotWebApplication and @ConditionalOnWebApplication</strong>&nbsp;: These annotations let configuration be included depending on whether the application is a “web application” or not</li><li><strong>@ConditionalOnProperty</strong>&nbsp;: This annotation lets configuration be included based on the presence and value of a Spring Environment property</li><li><strong>@ConditionalOnResource</strong>&nbsp;: This annotation lets configuration be included only when a specific resource is present in the classpath.</li><li><strong>@ConditionalOnExpression</strong>&nbsp;: This annotation lets configuration be included based on the result of a SpEL expression.</li><li><strong>@ConditionalOnCloudPlatform</strong>&nbsp;: This annotation lets configuration be included when the specified cloud platform is active.</li></ol>



## Summary



<p>In this spring boot annotations tutorial you have learnt about annotations and auto configuration features of spring boot. These are few of the most in use annotations which you might surely use in your spring boot application. Hope you liked it !<br></p>



<hr class="wp-block-separator is-style-dots"/>
