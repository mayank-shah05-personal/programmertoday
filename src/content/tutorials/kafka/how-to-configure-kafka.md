---
title: "Apache Kafka Configuration| Kafka Settings"
slug: "how-to-configure-kafka"
date: "2020-03-27 19:15:41"
category: "kafka"
categoryName: "Kafka"
tags: ["Apache Kafka Configuration", "how to configure kafka", "Kafka Settings"]
excerpt: ""
---

<p>We will go through Apache Kafka Configuration settings which you need to do as part of setting up Apache Kafka.</p>



<p>Four Kafka Component Settings</p>



<ul><li>Broker Settings </li><li>Producer Settings</li><li>Consumer Settings</li><li>Zookeeper Configuration with Kafka</li></ul>



## Apache Kafka Configuration



## 1. Broker Settings



<p>The Overall Performance of Kafka depends on the following Sub-settings.</p>



### 1. Connection Settings



<p>Zooker session timeout default value is 30000 ms(milliseconds).</p>



```java
zookeeper.session.timeout.ms
```



<p>Within this time the server sends Zookeeper heartbeat signals, if it fails to do so the server is considered to be dead.<br>Do not set this value too low, otherwise it will falsely consider a server dead, also do not set this value too high, otherwise zookeeper will take too long to determine a truly dead server.</p>



### 2. Topic Settings



<p>For each topic, Kafka maintains a structured commit log with one or more partitions. In general, the more the partitions in a Kafka cluster, more parallel consumers can be added, resulting in higher throughput.</p>



<p><strong>Important Topic Properties</strong></p>



```java
auto.create.topics.enable
```



<p>With this property set to true nonexistent topics get created automatically with a default replication factor</p>



```java
default.replication.factor
```



<p>For high availability production systems, you should set this value to at least 3.</p>



```java
num.partitions
```



<p>For automatically created topics it's default value is 1. You can change based on requirements.</p>



```java
delete.topic.enable
```



<p>This allows users to delete a topic from Kafka using the admin tool, if this property is turned off then Deleting a topic through the admin tool will have no effect.<br>By default this feature is turned off (set to false).</p>



### 3. Log Settings



```java
log.roll.hours
```



<p>The maximum time, in hours, before a new log segment is rolled out. The default value is 168 hours (seven days).</p>



<p>This setting controls the period of time after which Kafka will force the log to roll, even if the segment file is not full. This ensures that the retention process is able to delete or compact old data.</p>



```java
log.retention.hours
```



<p>The number of hours to keep a log file before deleting it. The default value is 168 hours (seven days).</p>



```java
log.dirs
```



<p>A comma-separated list of directories in which log data is kept. If you have multiple disks, list all directories under each disk.</p>



```java
log.retention.bytes
```



<p>The amount of data to retain in the log for each topic partition. By default, log size is unlimited.</p>



<p>If log.retention.hours and log.retention.bytes are both set, Kafka deletes a segment when either limit is exceeded.</p>



```java
log.segment.bytes
```



<p>The log for a topic partition is stored as a directory of segment files. This setting controls the maximum size of a segment file before a new segment is rolled over in the log. The default is 1 GB.</p>



<p><strong>Log Flush Management</strong></p>



```java
log.flush.interval.messages
```



<p>Specifies the number of messages to accumulate on a log partition before Kafka forces a flush of data to disk.</p>



```java
log.flush.scheduler.interval.ms
```



<p>Specifies the amount of time (in milliseconds) after which Kafka checks to see if a log needs to be flushed to disk.</p>



```java
log.segment.bytes
```



<p>Specifies the size of the log file. Kafka flushes the log file to disk whenever a log file reaches its maximum size.</p>



```java
log.roll.hours
```



<p>Specifies the maximum length of time before a new log segment is rolled out (in hours); this value is secondary to log.roll.ms. Kafka flushes the log file to disk whenever a log file reaches this time limit.</p>



### 4. Compacting Settings



```java
log.cleaner.dedupe.buffer.size
```



<p>Specifies total memory used for log de-duplication across all cleaner threads.</p>



<p>By default, 128 MB of buffer is allocated.</p>



```java
log.cleaner.io.buffer.size
```



<p>Specifies the total memory used for log cleaner I/O buffers across all cleaner threads. By default, 512 KB of buffer is allocated. </p>



### 5. General Broker Settings



```java
auto.leader.rebalance.enable
```



<p>Enables automatic leader balancing, default is enabled.</p>



```java
unclean.leader.election.enable
```



<p>This property allows you to specify a preference of availability or durability. This is an important setting: If availability is more important than avoiding data loss, ensure that this property is set to true. If preventing data loss is more important than availability, set this property to false.</p>



<p>This property is set to true by default, which favors availability.</p>



```java
controlled.shutdown.enable
```



<p>Enables controlled shutdown of the server. The default is enabled.</p>



```java
min.insync.replicas
```



<p>When a producer sets acks to "all", min.insync.replicas specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception.</p>



<p>You should set min.insync.replicas to 2 for replication factor equal to 3.</p>



```java
message.max.bytes
```



<p>Specifies the maximum size of message that the server can receive. </p>



```java
broker.rack
```



<p>The rack awareness feature distributes replicas of a partition across different racks.</p>



## 2. Producer Settings



<p>The lifecycle of a request from producer to broker involves several configuration settings:</p>



<p>The producer polls for a batch of messages from the batch queue, one batch per partition. A batch is ready when one of the following is true:a. batch.size is reached. Note: Larger batches typically have better compression ratios and higher throughput, but they have higher latency.</p>



<p><strong>a.</strong> batch.size is reached. Note: Larger batches typically have better compression ratios and higher throughput, but they have higher latency.</p>



<p><strong>b.</strong> linger.ms (time-based batching threshold) is reached. Note: There is no simple guideline for setting linger.ms values; you should test settings on specific use cases. For small events (100 bytes or less), this setting does not appear to have much impact.</p>



<p><strong>c.</strong> Another batch to the same broker is ready.</p>



<p><strong>d.</strong> The producer calls flush() or close().</p>



<p><strong>Some additional settings</strong></p>



```java
max.in.flight.requests.per.connection (pipelining)
```



```java
compression.type
```



<p>It accepts standard compression codecs ('gzip', 'snappy', 'lz4'), as well as 'uncompressed' (the default, equivalent to no compression).</p>



```java
acks
```



<p>The acks setting specifies acknowledgments that the producer requires the leader to receive before considering a request complete. This setting defines the durability level for the producer.<br> <strong>if Acks = 0;</strong> it means High Throughput , Low latency<br><strong> if Acks = 1;</strong> it means medium Throughput , medium latency<br><strong> if Acks = -1;</strong> it means low Throughput , High latency</p>



<p><strong>flush() :</strong> which makes all buffered records immediately available to send (even if linger.ms is greater than 0).</p>



## 3. Consumer Settings



<p>One basic guideline for consumer performance is to keep the number of consumer threads equal to the partition count.</p>



## 4. Zookeeper Configuration with Kafka



<p><strong>Some recommendations :</strong></p>



<ul><li>Do not run ZooKeeper on a server where Kafka is running.</li><li>Make sure you allocate sufficient JVM memory. A good starting point is 4GB.</li><li>To monitor the ZooKeeper instance, use JMX metrics.</li><li>When using ZooKeeper with Kafka you should dedicate ZooKeeper to Kafka, and not use ZooKeeper for any other components.</li></ul>



## Summary



<p>In this article we saw some configuration settings of Kafka components for it to run with high performance, we saw some recommended settings and what each setting means.<br>I Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
