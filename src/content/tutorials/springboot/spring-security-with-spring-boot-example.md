---
title: "Spring security with spring boot example"
slug: "spring-security-with-spring-boot-example"
date: "2020-04-11 18:41:14"
category: "springboot"
categoryName: "SpringBoot"
tags: ["Spring security with spring boot example", "Spring security with spring boot", "Spring security spring boot", "Spring security example"]
excerpt: ""
---

<p>Spring Security is a framework what spring calls it. It provides authentication, authorization, and protection against attacks. It has become kind of a standard for securing spring based applications.<br>In this tutorial we will learn about spring security with spring boot and its example.</p>



<p>Spring Security requires a Java 8 or higher Run-time Environment.</p>



<p>Spring security Features</p>



<ol><li>Authentication</li><li>Authorization</li><li>Protection against common exploits</li></ol>



## 1. Authentication



<p>There are many ways to authenticate users, like the most common way is by requiring user to enter username and password. There are many Password Storage Techniques like.</p>



<pre class="wp-block-preformatted"><strong>Using Spring Security PasswordEncoder.<br>Using BCryptPasswordEncoder.<br>Using DelegatingPasswordEncoder.<br>Using NoOpPasswordEncoder.</strong></pre>



## 2. Protection against common exploits



<p>Spring Security provides protection against common exploits. Whenever possible, the protection is enabled by default.</p>



<p>CSRF (Cross Site Request Forgery) Attacks<br>Default Security Http Headers.</p>



<p><strong>Example </strong>: Default Security HTTP Response Headers</p>



<pre class="wp-block-preformatted">Cache-Control: no-cache, no-store, max-age=0, must-revalidate
Pragma: no-cache
Expires: 0
X-Content-Type-Options: nosniff
Strict-Transport-Security: max-age=31536000 ; includeSubDomains
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=bloc</pre>



## 3. Http



<p>As a framework, Spring Security does not handle HTTP connections and thus does not provide support for HTTPS directly. However, it does provide a number of features that help with HTTPS usage, like.</p>



<pre class="wp-block-preformatted">Redirect to HTTPS<br>Strict Transport Security<br>Proxy Server Configuration</pre>



## Spring Security with Spring Boot Example



### 1. Project Structure



<div class="wp-block-image"><figure class="aligncenter size-large is-resized"><img src="/uploads/2020/04/springboot-spring-security-project-structure-min.png" alt="springboot-spring-security-project-structure" class="wp-image-1330" width="446" height="610"/></figure></div>



### 2. REST Controller - EmployeeController



<p>First creating a REST controller class like this, with few HTTP methods like GET, POST, DELETE.</p>


<pre>package com.programmertoday.springsecurity.controller;<br><br>import com.programmertoday.springsecurity.model.Employee;<br>import com.programmertoday.springsecurity.service.EmployeeService;<br>import org.springframework.beans.factory.annotation.Autowired;<br>import org.springframework.http.HttpStatus;<br>import org.springframework.web.bind.annotation.*;<br>import java.util.List;<br><br>@<span style="color: #3366ff;">RestController</span><br>@<span style="color: #3366ff;">RequestMapping</span>("api")<br>public class EmployeeController {<br><br>    @<span style="color: #3366ff;">Autowired</span><br>    EmployeeService empService;<br><br>    // Get all Employees<br>    @<span style="color: #3366ff;">GetMapping</span>("/employees")<br>    List&lt;Employee&gt; findAll() {<br>        return empService.findAll();<br>    }<br><br>    // Save Employees<br>    @<span style="color: #3366ff;">PostMapping</span>("/employees")<br>    @<span style="color: #3366ff;">ResponseStatus</span>(HttpStatus.CREATED)<br>    String newEmployee(@<span style="color: #3366ff;">RequestBody </span>Employee newEmployee) {<br><br>        empService.save(newEmployee);<br>        return "Success fully created Employees";<br>    }<br><br>    // Delete Employees with id<br>    @<span style="color: #3366ff;">DeleteMapping</span>("/employees/{id}")<br>    String deleteBook(@<span style="color: #3366ff;">PathVariable </span>Integer id) {<br><br>        empService.deleteEmpById(id);<br>        return "deleted employee with id " +id + " successfully";<br>    }<br>}</pre>


### 3. Model Class - Employee


<pre>package com.programmertoday.springsecurity.model;<br><br>public class <span style="color: #3366ff;">Employee</span> {<br><br>    private int empId;<br>    private String empName;<br>    private String empDept;<br>    private String empLocation;<br><br>    public <span style="color: #3366ff;">Employee</span>(int empId, String empName, <br>                    String empDept, String empLocation) {<br>        this.empId = empId;<br>        this.empName = empName;<br>        this.empDept = empDept;<br>        this.empLocation = empLocation;<br>    }<br><br>    public int getEmpId() {<br>        return empId;<br>    }<br><br>    public void setEmpId(int empId) {<br>        this.empId = empId;<br>    }<br><br>    public String getEmpName() {<br>        return empName;<br>    }<br><br>    public void setEmpName(String empName) {<br>        this.empName = empName;<br>    }<br><br>    public String getEmpDept() {<br>        return empDept;<br>    }<br><br>    public void setEmpDept(String empDept) {<br>        this.empDept = empDept;<br>    }<br><br>    public String getEmpLocation() {<br>        return empLocation;<br>    }<br><br>    public void setEmpLocation(String empLocation) {<br>        this.empLocation = empLocation;<br>    }<br>}</pre>


### 4. Service class - EmployeeService


<pre>package com.programmertoday.springsecurity.service;<br><br>import com.programmertoday.springsecurity.model.Employee;<br>import org.springframework.stereotype.Service;<br><br>import java.util.ArrayList;<br>import java.util.List;<br><br>@Service<br>public class <span style="color: #3366ff;">EmployeeService</span> {<br><br>    public List&lt;Employee&gt; <span style="color: #3366ff;">findAll</span>() {<br>        List&lt;Employee&gt; empList = new ArrayList&lt;&gt;();<br>        empList.add(new Employee(101,"Maverick","RE","SF"));<br>        empList.add(new Employee(102,"John","CS","NJ"));<br>        empList.add(new Employee(103,"Drake","HE","NYC"));<br>        return empList;<br>    }<br><br>    public void <span style="color: #3366ff;">save</span>(Employee newEmployee) {<br><br>        System.out.println("saving new employee");<br>        // .. add your own code, it's just for basic understanding<br>    }<br><br>    public void <span style="color: #3366ff;">deleteEmpById</span>(Integer id) {<br><br>        // .. add your own code, it's just for basic understanding<br>        System.out.println("Employee with "+id+" is deleted");<br>    }<br><br>}</pre>


### 5. Config class - SpringSecurityConfig


<pre>package com.programmertoday.springsecurity.configs;<br><br>import org.springframework.context.annotation.Configuration;<br>import org.springframework.http.HttpMethod;<br>import org.springframework.security.config.annotation.authentication.<br>builders.AuthenticationManagerBuilder;<br>import org.springframework.security.config.annotation.web.<br>builders.HttpSecurity;<br>import org.springframework.security.config.annotation.web.<br>configuration.WebSecurityConfigurerAdapter;<br><br>@<span style="color: #3366ff;">Configuration</span><br>public class SpringSecurityConfig extends WebSecurityConfigurerAdapter {<br><br>    // Creating just 2 users for demonstration<br>    @<span style="color: #3366ff;">Override</span><br>    protected void <span style="color: #3366ff;">configure</span>(AuthenticationManagerBuilder auth) throws Exception {<br><br>        auth.inMemoryAuthentication()<br>                .withUser("user").password("{noop}password").roles("USER")<br>                .and()<br>                .withUser("admin").password("{noop}password").roles("USER", "ADMIN");<br><br>    }<br><br>    // Securing the endpoints with HTTP Basic authentication<br>    @<span style="color: #3366ff;">Override</span><br>    protected void <span style="color: #3366ff;">configure</span>(HttpSecurity http) throws Exception {<br><br>        http<br>            //HTTP Basic authentication<br>            .httpBasic()<br>            .and()<br>            .authorizeRequests()<br>            .antMatchers(HttpMethod.GET, "/api/employees/**").hasRole("USER")<br>            .antMatchers(HttpMethod.POST, "/api/employees").hasRole("ADMIN")<br>            .antMatchers(HttpMethod.DELETE, "/api/employees/**").hasRole("ADMIN")<br>            .and()<br>            .csrf().disable()<br>            .formLogin();//.disable();<br><br>    }<br><br>}</pre>


### 6. SpringBootApplication - SpringSecurityApplication Class



<p>Now run the application.</p>


<pre>package com.programmertoday.springsecurity;<br><br>import org.springframework.boot.SpringApplication;<br>import org.springframework.boot.autoconfigure.SpringBootApplication;<br><br>@SpringBootApplication<br>public class <span style="color: #3366ff;">SpringSecurityApplication</span> {<br><br>   public static void main(String[] args) {<br>      <span style="color: #3366ff;">SpringApplication.run</span>(SpringSecurityApplication.class, args);<br>   }<br><br>}</pre>


### OUTPUT



### Example 1 : Unauthorized Login Unsuccessful because of Spring Security


<p><span style="color: #000000;">// With a different user(user123) who is not an authorized user</span><br>C:\&gt;<span style="color: #3366ff;">curl localhost:8080/api/employees -u user123:password</span><br><span style="color: #008000;">{"timestamp":"2020-04-05T14:39:25.805+0000","status":401,"error":"Unauthorized","message":"Unauthorized","path":"/api/employees"}</span></p>
<p><span style="color: #000000;">// Calling Delete API with a user who is not authorized to access Delete API</span><br>C:\&gt;<span style="color: #3366ff;">curl -X DELETE localhost:8080/api/employees/1 -u user:password</span><br><span style="color: #008000;">{"timestamp":"2020-04-05T14:37:23.688+0000","status":403,"error":"Forbidden","message":"Forbidden","path":"/api/employees/1"}</span></p>


### Example 2 : Successful Login


<p>GET API : with user=user and password=password</p>
<p>C:\&gt;<span style="color: #3366ff;">curl localhost:8080/api/employees -u user:password</span><br><span style="color: #008000;">[{"empId":101,"empName":"Maverick","empDept":"IT","empLocation":"SF"},{"empId":102,"empName":"John","empDept":"CS","empLocation":"NJ"},{"empId":103,"empName":"Drake","empDept":"HE","empLocation":"NYC"}]</span></p>
<p>DELETE API Call : with user=admin and password=password</p>
<p>C:\&gt; <span style="color: #3366ff;">curl -X DELETE localhost:8080/api/employees/1 -u admin:password</span><br><span style="color: #008000;">deleted employee with id 1 successfully</span></p>


### Try testing in Browser as well



<p>Open the browser : <strong>localhost:8080/api/employees</strong> - it will redirect to /login first</p>



<p>Provide the right credentials as configured in the <strong>SpringSecurityConfig </strong>class</p>



<figure class="wp-block-image size-large is-resized"><img src="/uploads/2020/04/spring-security-api-login-min-e1586609481344.png" alt="spring-security-api-login" class="wp-image-1356" width="539" height="406"/></figure>



<figure class="wp-block-image size-large"><img src="/uploads/2020/04/spring-security-api-example-min-e1586609434966.png" alt="spring-security-api-example" class="wp-image-1355"/></figure>



## Summary



<p>In this tutorial we learnt how to use spring security with REST APIs and spring boot. We created a spring boot REST based simple project and secured it using spring security. At the end we also saw the output of the code using curl command lines as well as in the browser.</p>



<p>Please comment below for suggestions and questions, I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
