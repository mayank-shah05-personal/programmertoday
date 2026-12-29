---
title: "Docker Installation on Windows & Linux"
slug: "docker-installation-on-windows-linux"
date: "2019-12-10 02:53:13"
category: "docker"
categoryName: "Docker"
tags: ["Docker", "Docker Installation"]
excerpt: ""
---

<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/docker/installation/Docker-tools-to-install-docker-on-windows-and-linux.png" alt="Docker-tools-to-install-docker-on-windows-and-linux"/></figure>



## 1. Docker installation on windows 10 pro



<hr class="wp-block-separator"/>



### System requirements:



<ul><li>Windows 10 64-bit: Pro, Enterprise, or Education (Build 15063 or later).</li><li>Hyper-V and Containers Windows features must be enabled.</li><li>The following hardware prerequisites are required to successfully run Client Hyper-V on Windows 10:<ul><li>64 bit processor</li><li>4GB system RAM</li><li>BIOS-level hardware virtualization</li></ul></li></ul>



### Installation includes



<ul><li>Docker Engine</li><li>Docker CLI</li><li>Docker Compose</li><li>Docker machine</li><li>Kitematic</li></ul>



### Installation Steps :



<ol><li>Download the installer from Docker HUB.&nbsp;<strong>Docker Desktop Installer.exe</strong>&nbsp;(sign up to start the download)</li><li>Follow the instructions which comes on the screen.</li><li>Click Finish to complete setup and start Docker desktop application</li></ol>



### Test successful installation



<ol><li>Open the Docker desktop application</li><li>Open a command prompt and type<br>$ docker -v<br>If it returns the version it means docker is installed successfully.</li><li>And also test by typing<br>$ docker run hello-world<br>Should return a message “Hello from Docker!”</li></ol>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/docker/installation/docker-app-installation.png" alt="docker app installation"/></figure>



<p></p>



## 2. Docker installation on Linux



<hr class="wp-block-separator"/>



### OS requirement



<p>You will need 64 bit version of linux like Ubuntu.<br></p>



### Installation Steps



<ol><li><strong>Install docker Engine first</strong><br>Update the apt package index:<br>$ sudo apt-get update</li><li><strong>Install packages to allow apt to use a repository over HTTPS:</strong><br>$ sudo apt-get install \<br>apt-transport-https \<br>ca-certificates \<br>curl \<br>gnupg-agent \<br>software-properties-common</li><li><strong>Verify that Docker Engine - Community is installed correctly by running the hello-world image.</strong><br>$ sudo docker run hello-world<br>Which should return a message “Hello from Docker!”</li></ol>



<hr class="wp-block-separator is-style-dots"/>
