---
title: "Apache Kafka - Introduction"
slug: "learn-kafka"
date: "2019-11-26 09:54:05"
type: "page"
---

## What is Kafka ?



<p>Apache Kafka is a distributed streaming platform. It is a fast, scalable and fault-tolerant publish subscribe messaging system. It is considered to be near real time when communicating between different applications and systems. Kafka originally was developed by linkedIn, later open sourced in 2011.</p>



<p>Before going into the details of Apache Kafka, let’s understand what is a messaging system?</p>



<p>If we have to transfer data from one application to another or one system to another, we use the Messaging System. With the help of Messaging System you need not worry about How to transfer data rather focus on the Data alone. There are two types of messaging patterns available - point to point &amp; publish subscribe (pub-sub) messaging system.</p>



<p>Where most of the messaging follow the pub-sub patter.</p>



<ol><li><strong>Point-to-Point Messaging Pattern</strong><br><br>In this system, the messages are persisted in a queue. A particular message can only be consumed by only on consumer. Once the message is read it disappears from the queue.</li><li><strong>Publish Subscribe Messaging Pattern</strong><br><br>In this system, the messages are persisted in a topic and unlike point-to-point consumer can subscribe to multiple topics. In terms of Kafka the producer is the publisher and consumer is the Subscriber.</li></ol>



## What is the need for Kafka?



<p>It is generally used in these scenarios:</p>



<ul><li>Building real-time streaming data pipelines that can be relied on to get data between systems or applications</li><li>Building real-time streaming applications that transform or react to the streams of data</li></ul>



## Uses



<p>Kafka is used for the following purposes:</p>



<ul><li>Is Reliable − Kafka is distributed, partitioned, replicated and fault tolerance.</li><li>Is Scalable − Kafka messaging system scales easily without down time.</li><li>Is Durable − Kafka uses Distributed commit log which means messages persists on disk as fast as possible, hence it is durable.</li><li>High Performance − Kafka has high throughput for both publishing and subscribing messages.</li></ul>



## Various Use Cases :



<p>Kafka is used for the following purposes:</p>



<ul><li>Messaging System</li><li>Metrics</li><li>Log Collection or Log Aggregation</li><li>Stream Processing</li><li>Event Sourcing</li><li>Website Activity Tracking</li><li>Commit Log</li></ul>



## Kafka Four Core APIs :



<figure class="wp-block-image size-large"><img src="/uploads/2019/12/Kafka-core-apis.png" alt="Kafka-core-apis" class="wp-image-487"/></figure>



<ol><li><strong>Consumer API</strong><br>Allows clients to connect to Kafka servers running in the cluster and consume streams of records from one or more Kafka topics. Kafka consumes the messages from Kafka topics.</li><li><strong>Producer API</strong><br>Allows clients to connect to Kafka servers running in the cluster and publish the stream of records to one or more Kafka topics.</li><li><strong>Streams API</strong><br>Allows clients to act as stream processors by consuming streams from one or more topics and producing the streams to other output topics. Allowing application to transform the input to output streams.</li><li><strong>Connector API</strong><br>This Kafka Connector API allows building and running reusable producers or consumers that connect Kafka topics to existing applications or data systems. For example, a connector to a relational database might capture every change to a table.</li></ol>



## Summary



<p>We learn about Kakfa features, its uses, usecases and core apis, Hope you liked it !<br></p>



<hr class="wp-block-separator is-style-dots"/>
