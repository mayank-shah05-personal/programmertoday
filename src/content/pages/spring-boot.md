---
title: "Spring Boot"
slug: "spring-boot"
date: "2019-11-08 18:28:12"
type: "page"
---

<p>Spring boot is kind of a sub project which was also developed by the developers of spring framework - to create standalone production ready applications with least amount of configuration requirement. Spring boot packaging is usually as jars(can be fat or normal) based on the requirements also used to make microservices.</p>



## Advantages of Spring Boot



<ol><li>Create stand-alone Spring applications that can be started using java -jar.</li><li>Embed Tomcat, Jetty or Undertow directly. You don't need to deploy WAR files.</li><li>It provides opinionated 'starter' POMs to simplify your Maven configuration.</li><li>It automatically configure Spring whenever possible.</li><li>It provides production-ready features such as metrics, health checks and externalized configuration.</li><li>Absolutely no code generation and no requirement for XML configuration.</li></ol>



## Spring initializr ( spring.io ) - Damn easy to generate new application !



<p>It is an online tool using which we can create a basic starter executable application adding all our required dependencies.<br></p>



#### Follow the below steps with ease :



<ul><li>You can choose a build/dependency management tool among(Mavne/Gradle)</li><li>Choose desired language among(java/groovy/kotlin)</li><li>Search for dependencies like Web, Spring REST, Hibernate, etc if you want to add any.</li><li>Now you are good to go,&nbsp;<strong>HIT Generate Project</strong>&nbsp;button. This will download the project template in you machine, Now feel free to use it.</li></ul>



## Spring boot example



<p>When you open the downloaded zip project, you will see a default created java file like below to start a java based springboot application.</p>



<pre class="wp-block-preformatted">import org.springframework.boot.SpringApplication;  
import org.springframework.boot.autoconfigure.SpringBootApplication;  
  
@SpringBootApplication  
public class SpringBootTestApplication {  
  
    public static void main(String[] args) {  
        SpringApplication.run(SpringBootTestApplication.class, args);  
    }  
}</pre>



<p>You can run the application just like you run a main program in you favourite IDE or as a jar in command line<br></p>



## A Spring REST application



<p><strong>The @RestController&nbsp;</strong>annotation - informs to the Spring to render the result back to the caller.The @RestController is a stereotype annotation. It adds @Controller and @ResponseBody annotations to the class.<br><strong>The @RequestMapping</strong>annotation - is used to provide routing information.</p>



<pre class="wp-block-preformatted">import org.springframework.web.bind.annotation.RequestMapping;  
import org.springframework.web.bind.annotation.RestController;  
@RestController  
public class TestController {  
    @RequestMapping(value = "/test", method = "GET")  
    public String display(){  
        return "Hello!";  
    }  
} }</pre>



## Dependency Management



<p>The dependency management in spring boot controls all the versions of the dependencies to be added so as to avoid discrepancies or version conflicts.<br><br>Spring boot manages configuration and dependencies automatically. If needed - overriding a dependency version also works in spring boot.<br><br>The spring boot project inherits the dependencies and other plugins from the&nbsp;<strong>spring boot starter parent</strong>&nbsp;- added by default from spring initialzr</p>



<pre class="wp-block-preformatted">&lt;parent&gt;  
    &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;  
    &lt;artifactId&gt;spring-boot-starter-parent&lt;/artifactId&gt;  
    &lt;version&gt;2.0.0.BUILD-SNAPSHOT&lt;/version&gt;  
&lt;/parent&gt;  
</pre>



<p><strong>To set the java version</strong>&nbsp;in the spring boot project, add the property below in pom.xml - added by default from spring initialzr</p>



<pre class="wp-block-preformatted">&lt;properties&gt;  
    &lt;java.version&gt;1.8&lt;/java.version&gt;  
&lt;/properties&gt;   
</pre>



<p><strong>Spring boot maven plugin</strong>&nbsp;- added by default from spring initialzr</p>



<pre class="wp-block-preformatted">&lt;build&gt;  
    &lt;plugins&gt;  
        &lt;plugin&gt;  
            &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;  
            &lt;artifactId&gt;spring-boot-maven-plugin&lt;/artifactId&gt;  
        &lt;/plugin&gt;  
    &lt;/plugins&gt;  
&lt;/build&gt;  
</pre>



## Spring Boot Application Properties



<p>Spring boot provides default properties when we create the project, but these properties can be overriden according to our needs.</p>



<p>For example: changing the server port .</p>



<p>Considering the default port was 8080 and this port is already in use in your machine, and you want your spring boot application to run in port 7070 just in case, do this by simple writing<br>server.port=7070<br>in your application.properties file or server: port: 7070 application.yml file<br></p>



## Spring Boot Starters



<p>Starters are a set of convenient dependency descriptors which we can include in our application.</p>



<p>For example, if we want to get started using Spring and JPA for database access, just include the spring-boot-starter-data-jpa dependency in your project. Starter should follow a naming pattern like: spring-boot-starter-*, where * is a particular type of application.<br>Few of the below application starters are provided by Spring Boot under the org.springframework.boot group:<br></p>



<p>spring-boot-starter-web-services<br>spring-boot-starter-data-redis<br>spring-boot-starter-web<br>spring-boot-starter-data-elasticsearch<br>spring-boot-starter-jdbc<br>spring-boot-starter-jersey<br>spring-boot-starter-aop<br>spring-boot-starter-security<br>production starter features:<br>spring-boot-starter-actuator<br>Technical starter - tomcat:<br>spring-boot-starter-tomcat<br></p>



## Spring Boot Actuator



<p>Spring Boot provides actuator to monitor and manage our application. Actuator is a tool which has HTTP endpoints. when application is pushed to production, you can choose to manage and monitor your application using HTTP endpoints.</p>



<p><strong>How to enable spring boot actuator in an application :</strong><br>Add the actuator starter dependency in the project:</p>



<pre class="wp-block-preformatted">&lt;dependencies&gt;  
    &lt;dependency&gt;  
        &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;  
        &lt;artifactId&gt;spring-boot-starter-actuator&lt;/artifactId&gt;  
    &lt;/dependency&gt;  
&lt;/dependencies&gt;
</pre>
