---
title: "Apache Kafka Architecture and Components"
slug: "apache-kafka-architecture-and-components"
date: "2019-12-09 17:03:27"
category: "kafka"
categoryName: "Kafka"
tags: []
excerpt: ""
---

## Cluster Architecture of Apache Kafka



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/Kafka-architecture-broker-zookeeper-consumer-producer-min.png" alt="Kafka-architecture-broker-zookeeper-consumer-producer-min" class="wp-image-472"/></figure>



## Apache Kafka Main Components



### Cluster



<p>It is a group of computers , each executing same instance of kafka broker.</p>



### Broker



<p>It is just a meaningful name given to the kafka server, kafka producer does not directly interact with the consumer, they use kafka broker as the agent or broker to interact. In a cluster there can be more than one brokers.</p>



<p>Brokers are stateless, hence to maintain the cluster state they use ZooKeeper.</p>



### Zookeeper



<p>ZooKeeper is used for managing and coordinating Kafka broker. ZooKeeper service is mainly used to notify producer and consumer about the presence of any new broker in the Kafka cluster system or failure of the broker in the Kafka cluster system. As per the notification received by the Zookeeper regarding presence or failure of the broker then producer and consumer takes decision and starts coordinating their task with some other broker.</p>



### Producers



<p>Producer is a component which pushes data to the brokers, it doesn’t wait for acknowledgement from the brokers rather sends data as fast as the brokers can handle. There can be more than one producers depending on the use case.</p>



### Consumers



<p>Since Kafka brokers are stateless, which means that the consumer has to maintain how many messages have been consumed by using partition offset. If the consumer acknowledges a particular message offset, it implies that the consumer has consumed all prior messages. The consumer issues an asynchronous pull request to the broker to have a buffer of bytes ready to consume. The consumers can kind of rewind or skip to any point in a partition simply by supplying an offset value. Consumer offset value is notified by ZooKeeper.</p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/Kafka-topic-partitions-min.png" alt="Kafka-topic-partitions-min" class="wp-image-473"/></figure>



### Kafka topic



<p>A kafka topic is a logical channel to which producers publish messages and from which the consumers receive messages.</p>



<p>A topic name must be unique so that it is identifiable by both producer and consumer, there can be any number of topics, we cannot modify the data once published.</p>



<p>A Topic may contain any number of partitions as shown in the picture above.</p>



### Partitions in kafka



<p>As you know broker store data of a topic, this data can be huge, break the data into two or more parts and distribute it to multiple computers.</p>



<p>In a Kafka cluster, Topics are split into Partitions and also replicated across brokers.</p>



<p>One can also add a key to the message to get ensured that all the messages with this key will end up in the same partition if the message is produced with the key. Because of this kafka also offers message sequence guarantee.</p>



<p>Otherwise without a key data is written to partitions randomly.</p>



### Offset



<p>It is the sequence id given to a message in a partition, an offset is local to a partition, There can be any number of partitions, with no limitations to it.</p>



<p>-- partition 1</p>



<p>-- partition 2</p>



<p>Each partition sits on a single machine.</p>



<p>Note: How to directly locate a message ?</p>



<p>You need to know 3 things:</p>



<ul><li>Topic name</li><li>Partition number</li><li>Offset</li></ul>



### Topic replication factor



<p>It is always a good design decision to have a replication factor of a topic. It helps when a broker goes down the replica will still have the topic data. For example if the replication factor is 2 then a broker will have atleast one additional copy other than the primary.</p>



<p>Replication takes places at partition level only.</p>



<p>There has to be a leader among Brokers for a given partition and that will be only one. The number of replication factor cannot be greater than the number of available brokers.</p>



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/Kafka-topic-replication-factor-min.png" alt="Kafka-topic-replication-factor-min" class="wp-image-474"/></figure>



### Consumer Group



<p><strong>Scenario</strong>&nbsp;: when hundreds of producers produce data to a single consumer, it’s hard to manage its volume and velocity.</p>



<p>Partitioning and consumer group is a tool for scalability, Maximum number of consumers in a group is equal to the total number of partitions you have on the topic.</p>



<p>Kafka doesn’t allow more than 2 consumers to read data from the same partition.</p>



<p>Also one consumer group will have one unique group id.<br></p>



## Summary



<p>We learn about Kakfa features, its uses, usecases and core apis, Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
