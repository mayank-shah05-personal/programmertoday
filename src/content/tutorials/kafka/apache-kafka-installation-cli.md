---
title: "Apache Kafka Installation - CLI"
slug: "apache-kafka-installation-cli"
date: "2019-12-09 17:08:18"
category: "kafka"
categoryName: "Kafka"
tags: []
excerpt: ""
---

## Follow These Very Simple Steps to install and start Kafka



<p><em>Prerequisite: Download and install jre</em></p>



<p><strong>Step 1</strong>&nbsp;: Download Kafka from official website( https://kafka.apache.org/downloads )</p>



<p><strong>Step 2</strong>&nbsp;: Edit the two configuration files</p>



<ul><li>Server.properties</li><li>Zookeeper.properties</li></ul>



<p><strong>Step 3</strong>&nbsp;: Start Zookeeper and then start Kafka</p>



<p><em>To Test&nbsp;</em>:</p>



<p><strong>Step 4</strong>&nbsp;: Create a topic, produce message on kafka topic, consume kafka topic<br></p>



## Let’s Begin !



<p><strong>1. Download kafka zip from the official website and then unzip it</strong>, you will see a folder structure like this.</p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/unzip-kafka-folder-structure.png" alt="unzip-kafka-folder-structure" class="wp-image-486"/></figure>



<p><strong>2.&nbsp;</strong><strong>Edit two config property files</strong></p>



<p>Change from :<br>log.dirs=/tmp/kafka-logs<br>to<br>log.dirs=E:/kafka/kafka-logs</p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/kafka-server-properties.png" alt="kafka-server-properties" class="wp-image-480"/></figure>



<p>Change from :<br>dataDir=/tmp/zookeeper<br>To<br>dataDir=E:/kafka/zookeeper</p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/kafka-zookeeper-properties.png" alt="kafka-zookeeper-properties" class="wp-image-481"/></figure>



<p><strong>3.&nbsp;</strong><strong>Start zookeeper and then start kafka</strong><strong>Start zookeeper server</strong></p>



<p>Goto &gt; Kafka directory &amp; run zookeeper</p>



<blockquote class="wp-block-quote"><p>E:\softwares\kafka_2.12-2.3.0>.\bin\windows\zookeeper-server-start.bat .\config\zookeeper.properties</p></blockquote>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/start-zookeeper-command-line.png" alt="start-zookeeper-command-line" class="wp-image-485"/></figure>



<p><strong>Start kafka server</strong></p>



<blockquote class="wp-block-quote"><p><code>E:\softwares\kafka_2.12-2.3.0>.\bin\windows\kafka-server-start.bat .\config\server.properties</code></p></blockquote>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/start-kafka-server.png" alt="start-kafka-server" class="wp-image-484"/></figure>



<p>You will see the message below if the start is successful : [2019-08-25 11:46:05,913] INFO [KafkaServer id=0] started (kafka.server.KafkaServer)</p>



<p>You will see the log directories and log files got created in the logs path given earlier in properties files.</p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/logs-kafka-zookeeper.png" alt="logs-kafka-zookeeper" class="wp-image-483"/></figure>



<p><strong>4.&nbsp;</strong><strong>Create Topic &gt; produce message on topic &gt; consume message from topic</strong></p>



<p>Example Topic name : “demotopic”<strong>Create topic</strong></p>



<p><code>E:\softwares\kafka_2.12-2.3.0>.\bin\windows\kafka-topics.bat --create --zookeeper localhost:2181 --replication-factor 1 --partitions 1 --topic demotopic</code></p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/create-kafka-topic-command-line.png" alt="create-kafka-topic-command-line" class="wp-image-476"/></figure>



<p>This is to create a topic</p>



<p><strong>List Kafka topics</strong></p>



<blockquote class="wp-block-quote"><p><code>E:\softwares\kafka_2.12-2.3.0>.\bin\windows\kafka-topics.bat --list --zooke eper localhost:2181</code></p></blockquote>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/list-kafka-topics-command-line.png" alt="list-kafka-topics-command-line" class="wp-image-482"/></figure>



<p>List all kafka topics<strong>Produce message on “demotopic”</strong></p>



<blockquote class="wp-block-quote"><p><code>E:\softwares\kafka_2.12-2.3.0>.\bin\windows\kafka-console-producer.bat --br oker-list localhost:9092 --topic demotopic</code></p></blockquote>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/kafka/installation/kafka-producer-send-message-to-a-topic.PNG" alt="kafka procuder message to a topic"/></figure>



<p>This produced message on a topic</p>



<p><strong>Consume message from “demotopic”</strong></p>



<blockquote class="wp-block-quote"><p><code>E:\softwares\kafka_2.12-2.3.0>.\bin\windows\kafka-console-consumer.bat --bo otstrap-server localhost:9092 --topic demotopic --from-beginning</code></p></blockquote>



<figure class="wp-block-image"><img src="https://websitemayanks.firebaseapp.com/assets/img/tech/kafka/installation/kafka-consumer-consume-message-from-a-topic.PNG" alt="kafka procuder message to a topic"/></figure>



<p>This is to consume a topic</p>



<p><strong>Delete a topic - demotopic</strong></p>



<p><code>E:\softwares\kafka_2.12-2.3.0>.\bin\windows\kafka-topics.bat --zookeeper lo calhost:2181 --delete --topic demotopic</code></p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/delete-a-topic-in-kafka-via-command-line.png" alt="delete-a-topic-in-kafka-via-command-line" class="wp-image-477"/><figcaption> Topic gets marked for deletion.</figcaption></figure>



<p></p>



## Summary



<p>Now you know how to install kafka zookeeper on your windows system and also you have learnt how to create topic , list topic, produce message and consume message from a topic and last but not least delete a topic.</p>



<p>Read next article to know how to create Producer Consumer code in JAVA.</p>



<hr class="wp-block-separator is-style-dots"/>
