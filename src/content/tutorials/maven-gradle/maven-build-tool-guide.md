---
title: "Maven Build Tool - Guide"
slug: "maven-build-tool-guide"
date: "2019-05-10 03:23:00"
category: "maven-gradle"
categoryName: "Maven-Gradle"
tags: ["Maven", "Maven Build Tool Guide", "Maven POM", "Learn maven in 5 minutes"]
excerpt: ""
---

<p>Maven is a build automation and a project management tool, mainly used for Java projects. Maven project structure and contents are declared in an xml file called pom.xml, referred as Project Object Model (POM), pom is the heart of the maven build system<br></p>



## Learn Maven in 5 minutes !



<p><strong>Step 1 :</strong><br>Download maven zip extract from&nbsp;<a href="https://maven.apache.org/download.cgi">here</a><br></p>



<p><strong>Step 2 :</strong><br>Unzip the dowloaded file and set the Environment variables<br>In Windows:<br>M2_HOME : C:\Program Files\Apache Software Foundation\apache-maven-3.3.1<br>M2=%M2_HOME%\bin<br>MAVEN_OPTS=-Xms256m -Xmx512m<br></p>



<p><strong>Step 3 :</strong><br>Check if maven configuration is done successfully :<br>C:\&gt;mvn --version<br>It should display information like below, if it does show something like below, it means the maven installation/configuration is successful.<br><code>Apache Maven 3.6.0 (97c98ec64a1fdfee7767ce5ffb20918da4f719f3; 2019-01-24T10:31:37+02:00)<br>Maven home: C:\Program Files\Apache Software Foundation\apache-maven-3.6.0\bin\..<br>Java version: 1.8.0_161, vendor: Oracle Corporation, runtime: C:\Program Files\Java\jdk1.8.0_161\jre<br>OS name: "windows 7", version: "6.1", family: "windows"</code><br></p>



## Create a Project



<p>Create a directory in your machine anywhere, eg: mkdir test</p>



<p><strong>Goto test</strong>&nbsp;: C:\&gt;cd test</p>



<p><strong>Run the command&nbsp;</strong>:<br>mvn archetype:generate -DgroupId=com.programmertoday.app -DartifactId=my-app -DarchetypeArtifactId=maven-archetype-quickstart -DarchetypeVersion=1.4 -DinteractiveMode=false</p>



<p><strong>This archetype</strong>&nbsp;: generate goal created a simple project based upon a maven-archetype-quickstart archetype and will create a directory with the name given in -DartifactId</p>



<p><strong>When you go inside this directory</strong>: C:\test&gt;cd my-app<br>you will see a pom.xml file and a src directory</p>



<p><strong>The src dir will have sub folders&nbsp;</strong>: src/main/java/com/programmertoday/app/App.java &amp; src/test/java/com/programmertoday/app/AppTest.java<br></p>



### Pom.xml file will look like this&nbsp;:



<pre class="wp-block-preformatted">&lt;project xmlns="http://maven.apache.org/POM/4.0.0" 
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
http://maven.apache.org/xsd/maven-4.0.0.xsd"&gt;
  &lt;modelVersion&gt;4.0.0&lt;/modelVersion&gt;
 
  &lt;groupId&gt;com.programmertoday.app&lt;/groupId&gt;
  &lt;artifactId&gt;my-app&lt;/artifactId&gt;
  &lt;version&gt;1.0-SNAPSHOT&lt;/version&gt;
 
  &lt;properties&gt;
    &lt;maven.compiler.source&gt;1.7&lt;/maven.compiler.source&gt;
    &lt;maven.compiler.target&gt;1.7&lt;/maven.compiler.target&gt;
  &lt;/properties&gt;
 
  &lt;dependencies&gt;
    &lt;dependency&gt;
      &lt;groupId&gt;junit&lt;/groupId&gt;
      &lt;artifactId&gt;junit&lt;/artifactId&gt;
      &lt;version&gt;4.12&lt;/version&gt;
      &lt;scope&gt;test&lt;/scope&gt;
    &lt;/dependency&gt;
  &lt;/dependencies&gt;
&lt;/project&gt;
</pre>



## Build the Project



<p><strong>C:\test\my-app&gt;mvn package</strong><br>Output<code>[INFO] ----------------------------------<br>[INFO] BUILD SUCCESSFUL<br>[INFO] ----------------------------------<br>[INFO] Total time: 2 seconds<br>[INFO] Finished at: Thu Jan 24 21:34:52 CEST 2019<br>[INFO] Final Memory: 3M/6M<br>[INFO] ----------------------------------</code></p>



<p></p>



<p>This command is a phase rather than a goal in the previous mvn archetype:generate command, So when a phase is given Maven will execute every phase in a sequence upto and including the one defined. For example if the phase given is C:\test\my-app&gt;mvn compile, then&nbsp;<strong>the phases that actually get executed are</strong>:<br>1. validate<br>2. generate-sources<br>3. process-sources<br>4. generate-resources<br>5. process-resources<br>6. compile<br></p>



<p>After mvn package, the command has created the package as the jar</p>



<p><strong>Now you can run the jar's main method by the command</strong>:<br>java -cp target/my-app-1.0-SNAPSHOT.jar com.programmertoday.app.App</p>



<p><strong>It prints the output on the console</strong><br></p>



<p>Hello world !<br></p>



## Maven Phases



<p>List of most common default lifecycle phases :</p>



<ul><li><strong>validate</strong>: validate the project is correct and all necessary information is available</li><li><strong>compile</strong>: compile the source code of the project</li><li><strong>test</strong>: test the compiled source code using a suitable unit testing framework. These tests should not require the code be packaged or deployed</li><li><strong>package</strong>: take the compiled code and package it in its distributable format, such as a JAR.</li><li><strong>integration-test</strong>: process and deploy the package if necessary into an environment where integration tests can be run</li><li><strong>verify</strong>: run any checks to verify the package is valid and meets quality criteria</li><li><strong>install</strong>: install the package into the local repository, for use as a dependency in other projects locally</li><li><strong>deploy</strong>: done in an integration or release environment, copies the final package to the remote repository for sharing with other developers and projects.</li></ul>



<p>There are two other Maven lifecycles of note beyond the default list above. They are</p>



<ul><li><strong>clean</strong>: cleans up artifacts created by prior builds</li><li><strong>site</strong>: generates site documentation for this project</li></ul>



## Alternate ways of using Maven :



<ul><li><strong>Build Maven project using eclipse IDE&nbsp;</strong>: Download maven plugin in eclipse and use.</li><li><strong>Build Maven project using Intellij IDE&nbsp;</strong>: You can use the external maven as configured above and use the Intellij console to run the maven goals.</li></ul>



## Summary



<p>In this tutorial we saw how to use maven as a build tool, how to create a maven based project, sample POM.xml, building the project and learn about maven phases.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
