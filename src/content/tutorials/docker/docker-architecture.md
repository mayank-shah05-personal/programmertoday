---
title: "Docker Architecture"
slug: "docker-architecture"
date: "2019-12-10 02:50:20"
category: "docker"
categoryName: "Docker"
tags: ["Docker", "docker architecture"]
excerpt: ""
---

## Traditional VM Vs Docker Architecture



<hr class="wp-block-separator"/>



<p>How Traditional Virtual Machines work Vs How Docker Virtualization works.</p>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/docker/architecture/docker-virtualization-without-hypervisor.png" alt="docker engine components"/></figure>



<figure class="wp-block-table"><table class=""><tbody><tr><th>Traditional Virtualization by VMware/Hyper V</th><th>Docker Virtualization</th></tr><tr><td>Hypervisor layer - is the one which is used to host VMs</td><td>Docker Engine -is the one used to run the OS</td></tr><tr><td>Guest OS - Now you would install multiple Operating systems as VMs</td><td>Guest OS - is not required in dockers as the docker takes the host OS as its guest os.</td></tr><tr><td>Apps - hence you will now install apps on your guest OS</td><td>Apps - all the apps you want are run as docker containers.</td></tr><tr><td></td><td>Advantage over VMs - Does not require additional hardware like RAM for Guest OS as everything runs as docker containers on the Host OS.</td></tr></tbody></table></figure>



## Docker Architecture



<hr class="wp-block-separator"/>



### Docker High Level Components



### 1. Docker Client



<p>Docker client enables user to interact with the docker daemon using docker CLI or REST API to do things like :</p>



<p>Docker build : to create an image</p>



<p>Docker run : to run the installed image</p>



<p>Docker pull : to pull the image from the registry<br></p>



### 2. Docker Host



<p>Docker host provides the complete environment to execute and run the applications. It consists of the docker daemon, images and the containers, network and storage.</p>



<p>It pulls the requested image from the docker registry and prepares a container of the image.</p>



<p>It is also used to create a bridge of network among the various docker instances running within the network to communicate with each other.</p>



<p>As storage it has options to mount data volumes, it mounts local directories to store data.<br></p>



### 3. Docker Registry



<p>Docker registry is an online repository from where you can download images.</p>



<p>Public docker registries includes the docker HUB, docker CLOUD and private registries can also be used.</p>



<p>Few of the common commands used:</p>



<p>docker pull : to pull image from docker registry</p>



<p>docker push : to publish image to the docker registry<br></p>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/docker/architecture/docker-architecture-components.png" alt="docker engine components"/></figure>



## Technology used to make Docker



<p>Docker is written in go language and it takes advantage of several already built in features of Linux kernel to deliver its functionalities.</p>



<hr class="wp-block-separator is-style-dots"/>
