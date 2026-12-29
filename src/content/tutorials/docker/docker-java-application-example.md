---
title: "Docker Java application example"
slug: "docker-java-application-example"
date: "2019-12-10 02:59:49"
category: "docker"
categoryName: "Docker"
tags: ["Docker", "Docker java application example"]
excerpt: ""
---

<p>Here in this tutorial we you will learn to create a&nbsp;<strong>java hello world</strong>&nbsp;application in docker.</p>



<p>Follow these steps to make a java application run in docker:</p>



<p>1. <strong>Create a directory</strong><br><br>Create this directory Just to keep all the files in place and organize them.$ mkdir docker-java-app</p>



<p>2. <strong>Create a Java file</strong><br><br>Create a sample java file inside the above created directory. For example name it as <strong>HelloWorld.java</strong></p>



<p>$ cd docker-java-app</p>



```java
class HelloWorld{  
  public static void main(String&#91;] args){  
    System.out.println("Hello World java app - in Docker");  
    }  
}
```



<p>3. <strong>Create a Dockerfile</strong><br><br>Dockerfile does not contain any file extension so please be careful in this with the name “Dockerfile”.FROM java:8<br>COPY . /var/www/java<br>WORKDIR /var/www/java<br>RUN javac HelloWorld.java<br>CMD ["java", "HelloWorld"]</p>



<p><strong>4. Build Docker Image</strong><br><br>Please make sure you run the docker build command in the directory where the Dockerfile is present, in our case it is the “docker-java-app” directory where both the files are kept.We can have any name for the image, for example here we named it as “java-hello-app”.$ docker build -t java-hello-appThis command will call the docker daemon to build this image.</p>



<p>5. <strong>Run Docker Image</strong><br><br>Just a simple command to run the image$ docker run java-hello-appWhich should give the following output:<code>Hello World java app - in Docker</code></p>



### Summary



<p>In this tutorial we learnt how to create a docker based simple java application, we learnt how to build an image and run it on docker using docker command CLI.</p>



<p>We hope you enjoyed learning this.</p>



<hr class="wp-block-separator is-style-dots"/>
