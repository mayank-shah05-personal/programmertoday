---
title: "RESTful WebServices - Fundamentals"
slug: "rest"
date: "2019-11-08 04:01:08"
type: "page"
---

<p>REST stands for REpresentational State Transfer. REST is an architetured style of designing applications. It’s a request response model in which data can be transferred in multiple formats such as JSON, XML etc. In a REST based architecture everything is a resource, a resource can be accessed through a common interface based on http standard methods. Every resource is identified by a an id called a URL. </p>



## JAX-RS - Java API for RESTful Web Services



<p><strong>JAX-RS</strong>&nbsp;: defined in JSR 311 - is a Java programming language API spec that provides support in creating web services according to the Representational State Transfer (REST) architectural pattern. It uses annotations, they include annotations like (@Path, @Get, @Put, etc).</p>



## Http methods are :



<ol><li><strong>GET</strong>&nbsp;− Provides a read only access to a resource. A resource is never changed hence called idempotent.</li><li><strong>PUT</strong>&nbsp;− creates a new resource. It must also be idempotent.</li><li><strong>DELETE</strong>&nbsp;− Used to remove a resource.</li><li><strong>POST</strong>&nbsp;– updates an existing resource or creates a new resource, hence not idempotent.</li></ol>



<p><strong>There are two main implementation of JAX-RS API.</strong><br>1. Jersey<br>2. RESTEasy<br></p>



## How to construct standard URIs/URLs ?



<p>some important points to consider while designing an api url are:</p>



<ol><li><strong>Use Plural Noun to define resources</strong></li><li><strong>Use Lowercase letters as a good practice</strong></li><li><strong>Do not use spaces -&nbsp;</strong>instead use underscores or hypens, eg: products_list</li><li><strong>Use HTTP verb -&nbsp;</strong>use annotations like GET, PUT etc, and do not use getDetails like uri</li><li><strong>Must have backward compatibility -&nbsp;</strong>Incase old public uri changes then it should never be made unavailable , good practice is to redirect it to the new uri using http code 300.</li></ol>



## Difference between SOAP and REST webservices



<figure class="wp-block-table"><table class=""><thead><tr><th>S.No</th><th>SOAP</th><th>REST</th></tr></thead><tbody><tr><td>1</td><td>SOAP is a protocol (Simple Object Access Protocol).</td><td>REST is an architectural style.</td></tr><tr><td>2</td><td>SOAP can't use REST because it is a protocol.</td><td>REST can use SOAP WS because it is just an architecture and can work in protocols like Http, SOAP.</td></tr><tr><td>3</td><td>SOAP uses services interface to expose business logic</td><td>REST uses urls to expose business logic</td></tr><tr><td>4</td><td>Requires more bandwidth, Since SOAP Messages contain a lot of information inside of it, the amount of data transfer using SOAP is generally a lot.</td><td>Requires less bandwidth and resources than SOAP</td></tr><tr><td>5</td><td>SOAP allows only xml data format</td><td>REST allows different data format such as Plain text, HTML, XML, JSON etc.</td></tr></tbody></table></figure>



## When to use REST and when to use SOAP ?



<p>Below are some of the key factors that determine when should one use either one of the technology for web services.</p>



<p class="has-medium-font-size"><strong><span style="text-decoration: underline;">REST services should be used in the following situations :</span></strong></p>



<p>1.&nbsp;<strong>Limited resources and bandwidth –</strong>&nbsp;Since SOAP messages are heavier in content and consume a far greater bandwidth, REST should be used in instances where network bandwidth is a constraint.<br>2.&nbsp;<strong>Statelessness –</strong>&nbsp;If there is no need to maintain a state of information from one request to another then REST should be used. If you need a proper information flow wherein some information from one request needs to flow into another then SOAP is more suited for that purpose. We can take the example of any online purchasing site. These sites normally need the user first to add items which need to be purchased to a cart. All of the cart items are then transferred to the payment page in order to complete the purchase. This is an example of an application which needs the state feature. The state of the cart items needs to be transferred to the payment page for further processing.<br>3.&nbsp;<strong>Caching –</strong>&nbsp;If there is a need to cache a lot of requests then REST is the perfect solution. At times, clients could request for the same resource multiple times. This can increase the number of requests which are sent to the server. By implementing a cache, the most frequent queries results can be stored in an intermediate location. So whenever the client requests for a resource, it will first check the cache. If the resources exist then, it will not proceed to the server. So caching can help in minimizing the amount of trips which are made to the web server.<br>4.&nbsp;<strong>Ease of coding –</strong>&nbsp;Coding REST Services and subsequent implementation is far easier than SOAP. So if a quick win solution is required for web services, then REST is the way to go.<br></p>



<p class="has-medium-font-size"><strong><span style="text-decoration: underline;">SOAP should be used in the following situations :</span></strong></p>



<p>1.&nbsp;<strong>Asynchronous processing and subsequent invocation –</strong>&nbsp;if there is a requirement that the client needs a guaranteed level of reliability and security then the new SOAP standard of SOAP 1.2 provides a lot of additional features, especially when it comes to security.<br>2.&nbsp;<strong>A Formal means of communication –</strong>&nbsp;if both the client and server have an agreement on the exchange format then SOAP 1.2 gives the rigid specifications for this type of interaction. An example is an online purchasing site in which users add items to a cart before the payment is made. Let's assume we have a web service that does the final payment. There can be a firm agreement that the web service will only accept the cart item name, unit price, and quantity. If such a scenario exists then, it's always better to use the SOAP protocol.<br>3.&nbsp;<strong>Stateful operations –</strong>&nbsp;if the application has a requirement that state needs to be maintained from one request to another, then the SOAP 1.2 standard provides the WS* structure to support such requirements.<br></p>



## Examples : REST sample apis with/without Response as return type



<hr class="wp-block-separator"/>



<p>1.&nbsp;<strong>Http GET - to get collection/List of entity</strong></p>



<pre class="wp-block-preformatted">@GET
@Path("/employees")
@Produces(MediaType.APPLICATION_XML)
public Employees getAllEmployees()
{
	Employees list = new Employees();
	list.setEmployeeList(new ArrayList&lt;Employee&gt;());
		
	list.getEmployeeList().add(new Employee(1, "Maverick"));
	list.getEmployeeList().add(new Employee(2, "Batman"));
	list.getEmployeeList().add(new Employee(3, "Robin"));
		
	return list;
}
</pre>



<p>2.&nbsp;<strong>Http GET - to get a single entity</strong></p>



<pre class="wp-block-preformatted">@GET
@Path("/employees/{id}")
@Produces(MediaType.APPLICATION_XML)
public Response updateEmployeeById(@PathParam("id") Integer id)
{
	if(id  &lt; 0){
			return Response.noContent().build();
	}
	Employee emp = new Employee();
		
	emp.setId(id);
	emp.setName("Batman");
		
	GenericEntity&lt;Employee&gt; entity = 
			new GenericEntity&lt;Employee&gt;(emp, Employee.class);
	return Response.ok().entity(entity).build();
}
</pre>



<p>3.&nbsp;<strong>Http POST - to add a single entry in an entity</strong></p>



<pre class="wp-block-preformatted">@POST
@Path("/employees")
@Consumes(MediaType.APPLICATION_XML)
@Produces(MediaType.APPLICATION_XML)
public Response addEmployee( Employee e ) throws URISyntaxException
{
	if(e == null){
	return Response.status(400).entity("Please add employee details !!")
	.build();
	}
		
	if(e.getName() == null) {
	return Response.status(400).entity("Please provide the employee name !!")
	.build();
	}
		
return Response.created(new URI("/rest/employees/"+e.getId()))
.build();
}
</pre>



## REST webservices Hello world tutorial



<p>Next Follow this - <a href="https://programmertoday.com/rest-jersey-hello-world-rest-api-example/">tutorial and learn how to create REST webservices using Jersey(library).</a><br></p>



## Summary



<p>In this article we learnt about RESTful Webservices, REST sample apis, Soap Vs REST apis, When to use what?.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
