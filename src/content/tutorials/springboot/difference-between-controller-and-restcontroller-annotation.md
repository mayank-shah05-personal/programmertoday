---
title: "Difference between @Controller and @RestController annotation"
slug: "difference-between-controller-and-restcontroller-annotation"
date: "2019-12-11 19:12:16"
category: "springboot"
categoryName: "SpringBoot"
tags: ["Springboot", "Difference between @Controller and @RestController annotation", "@Controller + @ResponseBody in spring"]
excerpt: ""
---

## Spring’s @Controller and @RestController Annotations



<p><strong>Controller</strong>&nbsp;: In Spring the incoming request are handled by the controllers, in terms of a web based application it is the servlet which is responsible for identifying a correct controller url.</p>



<figure class="wp-block-table"><table class=""><tbody><tr><th>S.No</th><th>@Controller</th><th>@RestController</th></tr><tr><td>1</td><td>Typically used in spring mvc applications</td><td>Typically Used in RESTful Web Services/AJAX calls which demand response in specific format like(eg: json, xml).</td></tr><tr><td>2</td><td>It is just @Controller , response body need to be added explicitly.</td><td>It is a combination of @Controller + @ResponseBody,<br>It does the job in single statement.</td></tr><tr><td>3</td><td>It typically sends data to a view resolver in html format and is used with technologies like the JSP or FTL.<br>To send response to REST based or AJAX calls @ResponseBody annotation is used along with @Controller.</td><td>It typically sends data back to applications like REST based or AJAX calls which is actually looking for a JSON type response and does not rely on view resolvers.<br>In such cases use @RestController</td></tr><tr><td>4</td><td>If you see the code within.<br><br>@Target(value=TYPE) @Retention(value=RUNTIME) @Documented @Component public @interface Controller {     //..... }                   </td><td>If you see the code within.<br><br>@Target(value=TYPE) @Retention(value=RUNTIME) @Documented @Controller @ResponseBody public @interface RestController {     //….. }   </td></tr></tbody></table></figure>



<p></p>



## Examples



## 1. @Controller - Usage in spring mvc application



<pre class="wp-block-preformatted">@Controller
@RequestMapping("department")
public class DepartmentController
{
    @RequestMapping(value = "/{name}", method = RequestMethod.GET)
    public Department getDepartmentByName(@PathVariable String name, Model model) {
  
        //pull data, set in model and then return the template
  
        return departmentTemplate;
    }
}        
        </pre>



## 2. @Controller + @ResponseBody in spring



<pre class="wp-block-preformatted">@Controller
@ResponseBody
@RequestMapping("department")
public class DepartmentController
{
    @RequestMapping(value = "/{name}", method = RequestMethod.GET, 
                    produces ="application/json")
    public Department getDepartmentByName(@PathVariable String name) {
  
        //pull data, set model and then return Object model in json format
  
        return department;
    }
}
        </pre>



## 3. @RestController in spring



<pre class="wp-block-preformatted">@RestController
@RequestMapping("department")
public class DepartmentController
{
    @RequestMapping(value = "/{name}", method = RequestMethod.GET, 
                    produces ="application/json")
    public Department getDepartmentByName(@PathVariable String name) {
  
        //pull data, set model and then return Object model in json format
  
        return department;
    }
}                
        </pre>



<blockquote class="wp-block-quote"><p><strong>This code does the same job as in example 2 , here we use single annotation(@RestController) instead of two(@Controller, @ResponseBody).</strong></p></blockquote>



## Spring’s @RequestMapping annotation



<p>This annotation is used to provide routing information or you can understand in a simple way it allows application to understand different apis with the help of URL, a unique URL for every api.</p>



<p>A sample code is here:</p>



<pre class="wp-block-preformatted">@RestController  
public class HomeController {  
@RequestMapping(value = "/allDepartmentNames", method = "GET")  

    public List getAllDepartmentName(){  
  //….
        return list;  
    }  
}                
        </pre>



## Summary



<p>In this spring boot annotations tutorial you have learnt about annotations and auto configuration features of spring boot. These are few of the most in use annotations which you might surely use in your spring boot application. Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
