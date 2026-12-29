---
title: "Docker - docker Commands"
slug: "docker-docker-commands"
date: "2019-12-10 03:06:08"
category: "docker"
categoryName: "Docker"
tags: ["Docker", "Docker commands"]
excerpt: ""
---

### List of useful Docker commands :



<p>1. docker ps : to list the running containers</p>



<p>2. docker ps -a : to list all the containers even the terminated ones</p>



<p>3. docker images : to find the images installed</p>



<p>4. Remove an image:<br>    docker rmi ImageID1 ImageID2</p>



<p>5. docker stop id : to stop the image from running</p>



<p>6. docker inspect imagename</p>



<p>7. docker inspect containerName : (return a payload json)</p>



<p>8. docker exec -ti containerid /bin/bash : this is used to go inside the container</p>



<p>9. docker logs containerid</p>



<p>10. docker rm containerid : to remove a stopped container</p>



<p>11. docker rm $(docker ps -a -q)</p>



<p>12. systemctl start docker : to start the docker daemon</p>



<p>13. systemctl stop docker : stop the docker daemon</p>



<p>14. docker network create network-name</p>



<p>15. restart docker container<br>      docker restart container-id/name</p>



### Summary



<p>In this tutorial we learnt few other commands which are very useful in docker.</p>



<p>We hope you enjoyed learning this.</p>



<hr class="wp-block-separator is-style-dots"/>
