---
title: "Spring Boot microservices"
slug: "spring-boot-microservices"
date: "2019-12-11 19:05:15"
category: "springboot"
categoryName: "SpringBoot"
tags: ["spring boot microservices", "monolithic", "microservices architecture", "challenges of monolithic arthictecure", "Springboot"]
excerpt: ""
---

<p>This post will make you understand the basics of microservices and its architecture.</p>



<p>What you get to know :</p>



<ul><li>What is a Monolith application?</li><li>What is a Microservice?</li><li>What are the Challenges with Microservices?</li><li>How does Spring Boot and Spring Cloud make developing Microservices easy?</li></ul>



## What is a Monolith Application?



<p>If you have ever worked in a project of this sort where</p>



<ul><li>A team is of size say more than 20 working for it</li><li>Application is of hundred thousands of lines of code.</li><li>The application has wide range of functionalities</li><li>Debugging is a big challenge</li><li>Introducing a new technology is a big challenge or nearly impossible.</li><li>And you release it to production one each month</li></ul>



<p>Then the application has characteristics of a Monolith application.<br></p>



## Challenges which are faced here :



<ul><li>Scalability one of the greatest Challenges.</li><li>Difficulty in new Technology Adoption/introduction.</li><li>Adapt new Processes - like Agile?</li><li>Difficult to Automate Tests.</li><li>Difficult to Adapt to Modern Development Practices</li></ul>



# Microservices



<p>To overcome the challenges faced in Monolith application came the Microservices, which are scalable and easy to adapt to new technologies.</p>



## So what are Microservices ?



<p>As defined by some experts, Developing an application as a suite of small services Each running in its own process and communicate with light weight mechanism(often as HTTP resource APIs). These services are independently deployable by automated systems and these may use independent or different data storage technologies.</p>



<p>So a few important characteristics which defines a microservice can be :</p>



<ul><li>Small units which do their job and are easily deployable.</li><li>They communicate via HTTP REST calls or triggered event based.</li><li>Which are easily scalable.</li></ul>



## Advantages of Microservices



<ul><li>New Technology &amp; Process Adaption becomes easier. You can try new technologies with each microservice that we create.</li><li>Faster Release Cycles - You can adopt agile development methods, create microservices which are easy to maintain and deploy.</li><li>Scaling with Cloud is really simple.</li><li>Easy Automation Testing because of smaller units of microservices.</li></ul>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/springboot/microservices/monolith-architecture.png" alt="spring boot monolith-architecture"/></figure>



## Vs



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/springboot/microservices/Springboot-microservices-architecture-vs-monolith-architecture.png" alt="spring-boot-microservices-architecture-vs-monolith-architecture"/></figure>



## Challenges in Microservice Architectures



<p>While developing a number of smaller components might look easy, there are a number of inherent complexities that are associated with microservices architectures.</p>



<p>Lets look at some of the challenges:</p>



<ul><li><strong>Fast Setup needed</strong>&nbsp;: You cannot spend a month setting up each microservice. You should be able to create microservices quickly.</li><li><strong>DevOps Automation</strong>&nbsp;: Because there are a number of smaller components instead of a monolith application, you need to automate everything - Builds, Deployment etc.</li><li><strong>Monitoring &amp; Visibility</strong>&nbsp;: You now have a number of smaller components to deploy and maintain. Maybe 100, 1000 or maybe more. You should be able to monitor and identify problems automatically. You need great visibility around all the components.</li><li><strong>Bounded Context</strong>&nbsp;: Deciding the boundaries of a microservice is not an easy task. Your understanding of the domain evolves over a period of time and so does the scope of a functionality. You need to ensure that the microservice boundaries evolve.</li><li><strong>Configuration Management Solution</strong>&nbsp;: You need to maintain configurations for hundreds of components across environments so You would need a Configuration Management solution.</li><li><strong>Configuration Management Solution</strong>&nbsp;: You need to maintain configurations for hundreds of components across environments so You would need a Configuration Management solution.</li><li><strong>Fault Tolerance</strong>&nbsp;: If a microservice at the bottom of the call chain fails, it can have knock on effects on all other microservices. Microservices should be fault tolerant by Design so no other service bears its impact.</li><li><strong>Debugging</strong>&nbsp;: When there is a problem that needs investigation, you might need to look into multiple services across different components. So the Centralized Logging and Dashboards are essential to make it easy to debug problems.</li></ul>



## Solutions to Challenges with Microservice Architectures



<blockquote class="wp-block-quote"><p>One Stop solution -&nbsp;<strong>Spring Boot</strong></p></blockquote>



<ul><li>Provide non-functional features</li><li>embedded servers (easy deployment with containers)</li><li>metrics (for monitoring)</li><li>health checks (for monitoring services)</li><li>externalized configuration</li></ul>



## Summary



<p>In this spring boot microservices tutorial you have learnt about monolithic and microservices architecture, challenges of monolithic arthictecure and how microservices overcome its challenges its uses advantages.<br>Hope you liked it !<br></p>



<hr class="wp-block-separator is-style-dots"/>
