---
title: "Spring boot actuator and its endpoints"
slug: "spring-boot-actuator-and-its-endpoints"
date: "2019-12-11 19:00:47"
category: "springboot"
categoryName: "SpringBoot"
tags: ["Spring boot actuator", "Exposing Actuator Endpoints", "Enabling and Disabling Actuator Endpoints", "Springboot"]
excerpt: ""
---

<p>Spring Boot Actuator is a sub-project of Spring Boot. It provides several production ready features to any spring boot application. Once it is added in any spring boot application, it exposes a number of&nbsp;<strong>REST endpoints to monitor</strong>&nbsp;your application. You can monitor your application health, version details, thread dumps, logger details, application bean details, etc. without writing any code to avail these features.</p>



<p>After configuring spring actuator in your project, you get&nbsp;<strong>around 15 built-in</strong>&nbsp;endpoints to manage and monitor your application by default. The list of these endpoints are provided below. In case you require more control, you can&nbsp;<strong>also add your own endpoints</strong>. Not only this spring actuator also provide flexibility to&nbsp;<strong>rename the existing</strong>&nbsp;REST endpoints to any custom name you want.<br></p>



## Creating a Spring Boot application with Actuator



<p>Two ways to do that:</p>



<ol><li>Using Spring.io initializr - also select Actuator jar along with others.</li><li>By creating a spring boot project and adding Actuator Dependency to it.</li></ol>



<p>This annotation is basically used on the class with main method, to mark the class as the main class of the application.</p>



<pre class="wp-block-preformatted">&lt;dependency&gt;
  &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
  &lt;artifactId&gt;spring-boot-starter-actuator&lt;/artifactId&gt;
&lt;/dependency&gt;
        </pre>



<p>Where Spring boot Parent version is:</p>



<pre class="wp-block-preformatted">&lt;parent&gt;
  &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
  &lt;artifactId&gt;spring-boot-starter-parent&lt;/artifactId&gt;
  &lt;version&gt;2.1.7.RELEASE&lt;/version&gt;
  &lt;relativePath/&gt; &lt;!-- lookup parent from repository --&gt;
&lt;/parent&gt;
       </pre>



<p>And For Gradle,</p>



<pre class="wp-block-preformatted">dependencies {
  compile("org.springframework.boot:spring-boot-starter-actuator")
}
        </pre>



## Monitoring your application through Actuator Endpoints



<figure class="wp-block-table"><table class=""><tbody><tr><th>EndPoints</th><th>API Description</th><th>Default Value</th></tr><tr><td>actuator</td><td>It provides a hypermedia-based "discovery page" for the other endpoints. It requires Spring HATEOAS to be on the classpath.</td><td>True</td></tr><tr><td>auditevents</td><td>It exposes audit events information for the current application.</td><td>True</td></tr><tr><td>autoconfig</td><td>It is used to display an auto-configuration report showing all auto-configuration candidates and the reason why they 'were' or 'were not' applied.</td><td>True</td></tr><tr><td>beans</td><td>It is used to display a complete list of all the Spring beans in your application.</td><td>True</td></tr><tr><td>configprops</td><td>It is used to display a collated list of all @ConfigurationProperties.</td><td>True</td></tr><tr><td>dump</td><td>It is used to perform a thread dump.</td><td>True</td></tr><tr><td>env</td><td>It is used to expose properties from Spring's ConfigurableEnvironment.</td><td>True</td></tr><tr><td>flyway</td><td>It is used to show any Flyway database migrations that have been applied.</td><td>True</td></tr><tr><td>health</td><td>It is used to show application health information.</td><td>False</td></tr><tr><td>info</td><td>It is used to display arbitrary application info.</td><td>False</td></tr><tr><td>loggers</td><td>It is used to show and modify the configuration of loggers in the application.</td><td>True</td></tr><tr><td>liquibase</td><td>It is used to show any Liquibase database migrations that have been applied.</td><td>True</td></tr><tr><td>Metrics</td><td>It is used to show metrics information for the current application.</td><td>True</td></tr><tr><td>mappings</td><td>It is used to display a collated list of all @RequestMapping paths.</td><td>True</td></tr><tr><td>shutdown</td><td>It is used to allow the application to be gracefully shutdown.</td><td>True</td></tr><tr><td>trace</td><td>It is used to display trace information.</td><td>True</td></tr></tbody></table></figure>



## Enabling and Disabling Actuator Endpoints



<p>By Default it Exposes 2 endpoint(s) beneath base path '/actuator'</p>



<p>You can enable or disable an actuator endpoint by setting the property management.endpoint.id. enabled to true or false (where id is the identifier for the endpoint).</p>



<p>For example, to enable the shutdown endpoint, add the following to your application.properties file -</p>



<blockquote class="wp-block-quote"><p><strong>management.endpoint.shutdown.enabled=true</strong></p></blockquote>



## Exposing Actuator Endpoints



<p>To enable the rest of the 15 endpoints , add the following to you applicaiton.properties</p>



<blockquote class="wp-block-quote"><p><strong>management.endpoints.web.exposure.include=*</strong></p></blockquote>



<p>Or if you want to expose only specific endpoint , then add the following to properties file</p>



<p>management.endpoints.web.exposure.include=health,info // this will enable only health and info rest end points.<br></p>



## Summary



<p>In this spring boot actuator tutorial you have learnt about actuator and the amount of apis if offers to help you monitor and manage your applications health. These features you must add and explore in your spring boot application. Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
