---
title: "Spring AOP - Aspect Oriented Programming"
slug: "spring-aop-aspect-oriented-programming"
date: "2019-12-11 18:44:28"
category: "spring"
categoryName: "Spring"
tags: ["Spring", "Spring AOP", "Aspect Oriented Programming", "Aspect", "Advice"]
excerpt: ""
---

<p>AOP is&nbsp;<strong>like triggers</strong>&nbsp;in programming languages such as Perl, .NET, Java, and others.<br>Spring AOP module&nbsp;<strong>provides interceptors</strong>&nbsp;to intercept an application. For example, when a method is executed, you can add extra functionality which executes always before or after the method execution using annotations and xml configurations.<br>AOP involves&nbsp;<strong>breaking down program logic</strong>&nbsp;into distinct parts called&nbsp;<strong>concerns</strong>. Aspects enable the modularization of concerns that cut across multiple types and objects (often termed crosscutting concerns).<br><strong>Common examples are -&nbsp;</strong>logging, auditing, transactions, security, caching, etc.<br></p>



## Given a scenario :



<p>You have to maintain log and send notifications when methods starting with *serviceImpl are called.<br><strong>One way :&nbsp;</strong>is to write the log statements in every serviceImpl methods<br><strong>Problem :&nbsp;</strong>after you write the logs, if requirement comes to change the logging statment, then you need to change it in every possible method where you wrote the log statement, it leads to severe maintenance problem.<br><strong>Better way :&nbsp;</strong>Define a concerns and use it. Even if you want to change the logs then you need to change it at only one place and not in every file.<br></p>



### AOP terminologies



<p><strong>1. Aspect :&nbsp;</strong>An Aspect is the concern (cross cutting concern) which you want to implement in the application such as logging, performance monitoring, transactional handing etc.</p>



<p><strong>2. Advice :&nbsp;</strong>An Advice is the actual implementation of the aspect. Aspect is a concept and Advice is the concrete implementation of the concept.</p>



<p><strong>3. Join Point :&nbsp;</strong>JoinPoint is a point in the execution of the program where an aspect can be applied. It could be before/after executing the method, before throwing an exception, before/after modifying an instance variable etc. Keep in mind that it is not necessary and also not required to apply an aspect at all the available join points. Spring AOP only supports method execution join points.</p>



<p><strong>4. Aspect :&nbsp;</strong>An Aspect is the concern (cross cutting concern) which you want to implement in the application such as logging, performance monitoring, transactional handing etc.</p>



<p><strong>5. Point cut :&nbsp;</strong>PointCuts tell on which join points the aspect will be applied. An advice is associated with a point cut expression and is applied to a join point which matches the point cut expression.</p>



<p><strong>6. Target :&nbsp;</strong>An Aspect is the concern (cross cutting concern) which you want to implement in the application such as logging, performance monitoring, transactional handing etc.</p>



<p><strong>7. Weaving :&nbsp;</strong>Weaving is the process of linking aspects with other application types or objects to create an advised object. This can be done at compile time, load time, or at runtime.<br></p>



## Types of Advice&nbsp;Spring aspects work with these advice



<ul><li>Before Advice: it executes before a join point.</li><li>After Returning Advice: it executes after a joint point completes normally.</li><li>After Throwing Advice: it executes if method exits by throwing an exception.</li><li>After (finally) Advice: it executes after a join point regardless of join point exit whether normally or exceptional return.</li><li>Around Advice: It executes before and after a join point.</li></ul>



## Summary



<p>In this tutorial we learnt about Spring Aspect Oriented Programming, AOP terminologies, a scenario where it can be used and types of Advice.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
