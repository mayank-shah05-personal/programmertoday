---
title: "Docker Overview"
slug: "docker"
date: "2019-11-26 09:56:47"
type: "page"
---

<p>Docker is an <strong>open source platform</strong> tool to automate the <strong>deployment</strong> of applications and its dependencies as a portable self-sufficient containers that can run virtually anywhere on any machine or OS.<br>Docker is a lightweight alternative to the <strong>virtualization</strong> provided by traditional hypervisors like VMs. Using Docker, you can <em>quickly deploy</em> and <em>scale</em> applications into any environment and know your code will run.</p>



## Docker Features



### Why to use docker ?



<ul><li>Docker lets you ship application code faster, seamlessly in the form of containers and run anywhere in any environment like (dev,test,prod).</li><li>As the docker containers are lightweight they are easily scalable.</li></ul>



### When to use docker ?



<ul><li>Docker containers can be used as a platform to build modern applications like microservices</li><li>Docker is used to make the continuous integration process free from dependencies version conflicts</li><li>It is used to make a complete package of any application into container that can be executed by novice or non-technical users</li><li>It can be used if scalability is the concern as docker provides easy scalability</li></ul>



## Docker Images and Containers



### What is a Docker Image ?



<p>Docker image is a read only template that defines the docker container. It has the code of application being built, its libraries and its dependencies.<br></p>



### What are Docker swarm, Kubernetes ?



<p>These are the scaling and orchestration tools. Docker swarm - is the one provided by docker itself. Kubernetes - is another open source Container Management tool, which can manage scaling up the containers for eg: scaling upto 50-100 containers. It is compared with Docker swarm.<br></p>



## Docker Components



<ol><li><strong>Docker for Windows/Mac/Linux</strong>&nbsp;− This is the application needed to install in machines to run the docker containers.</li><li><strong>Docker Enginer</strong>&nbsp;− It is used to build docker images and create containers.</li><li><strong>Docker Hub</strong>&nbsp;− It is a cloud repository for various docker images, which later can be pulled by different users working in different envs. eg: pull jdk</li><li><strong>Docker Compose</strong>&nbsp;– It is a component used to multiple containers as a single service. By creating a docker-compose.yaml file and declaring all the required dependencies in it required for an application to run, eg: mysql db, jdk, to run a java based application.<br>Used to manage different containers and let them interact with each other. For eg: 2 services(deployed as 2 containers) also can interact with each other.</li></ol>



## Docker Engine



<p>Docker Engine is a client-server application which runs on your system having these components:</p>



<ol><li>A Server which is a&nbsp;<strong>daemon</strong>&nbsp;process which always running.</li><li>A&nbsp;<strong>REST API</strong>&nbsp;which specifies interfaces which other programs or applications can use to instruct the daemon server what to do.</li><li>A&nbsp;<strong>CLI</strong>&nbsp;which is the command line interface where you can directly via command talk to the daemon server and pass the instructions.</li></ol>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/docker-engine-components.jpg" alt="docker-engine-components" class="wp-image-503"/></figure>



## How to use Docker ?



<p>After docker installation on your machine, do the following steps to build a docker image and run</p>



<ol><li><strong>Check Docker version:</strong><br>$docker -v</li><li><strong>Build Docker file :</strong>&nbsp;and place Dockerfile in the current directory<br>$docker build -f Dockerfile -t docker-spring-boot .<br>where Dockerfile : from current dir<br>and target image file name : docker-spring-boot at current location with the dot</li><li><strong>List Docker Images:</strong><br>$docker images</li><li><strong>Run Docker image at some port:</strong><br>$docker run -p 8080:8080 docker-spring-boot</li><li><strong>Optional : Before we can use the docker stack deploy command we’ll first run:</strong><br>$docker swarm init</li></ol>



## Sample Dockerfile example



<p><code>FROM openjdk:8<br>ADD target/DockerTest-0.0.1-SNAPSHOT.jar DockerTest-0.0.1-SNAPSHOT.jar<br>EXPOSE 8080<br>ENTRYPOINT ["java","-jar","DockerTest-0.0.1-SNAPSHOT.jar"]</code></p>



<p>Then build using Dockerfile<br><strong>$ docker build -f /path/to/a/Dockerfile .</strong><br></p>



## How to Make a Jenkins Pipeline :



<p><strong>Step 1:</strong>&nbsp;create various jobs for various services</p>



<p><strong>Step 2:</strong>&nbsp;Link Git url for each job</p>



<p><strong>Step 3:</strong>&nbsp;Add a build script which does:<br>&gt;mvn clean install<br>&gt;builds a docker image<br>&gt;then push it to&nbsp;<code>docker Hub</code>&nbsp;(i.e a docker online repository)</p>



<hr class="wp-block-separator is-style-dots"/>
