---
title: "Gradle Build Tool - Guide"
slug: "gradle-build-tools-guide"
date: "2019-05-10 03:27:00"
category: "maven-gradle"
categoryName: "Maven-Gradle"
tags: ["Gradle", "Gradle Build Tool", "Learn Gradle for beginners"]
excerpt: ""
---

<p>Gradle Build Tool is an open source, advanced general purpose build management system. It is built on ANT, Maven, and lvy repositories. It supports Groovy based Domain Specific Language (DSL) over XML.</p>



<p>Gradle handles two major things using its build script - one the project build and the other is tasks.<br><br><strong>A Task</strong>&nbsp;- means small chunk of work which the build performs and a project is made of many tasks, examples : creating a jar package, compiling files or any other target like in ANT build xml file.<br></p>



## Build a gradle script



<p>Gradle used groovy language to make build scripts, it follows UTF-8 standard</p>



<p><strong>File name : build.gradle</strong></p>



<p>Sample script to run a task</p>



<pre class="wp-block-preformatted"> 
 task print {
            doLast {
            println 'ProgrammerToday'
                    }
            }
        	</pre>



<p>Execute the script&nbsp;: C:\&gt; gradle -q print<br></p>



## To build source files from other folder



<p>Do the following in the build script, for example if the folder name is src instead of the usual src/main/java</p>



<pre class="wp-block-preformatted"> 
apply plugin: 'java'
sourceSets {
    main {
      java {
          srcDir 'src'
      }
    }
  
    test {
      java {
          srcDir 'test'
      }
    }
}
        </pre>



## Adding dependencies in the gradle build file



<pre class="wp-block-preformatted">apply plugin: 'java'

repositories {
    jcenter()
}

dependencies {
    compile 'org.slf4j:slf4j-api:1.7.12'
    testCompile 'junit:junit:4.12'
}
        </pre>



## To run a main class from the build file



<p>Assuming there is a class Test with a main method</p>



<pre class="wp-block-preformatted">apply plugin: 'java'

repositories {
    jcenter()
}

dependencies {
    compile 'org.slf4j:slf4j-api:1.7.12'
    testCompile 'junit:junit:4.12'
}

jar {
    manifest {
      attributes 'Main-Class': 'com.gradle.main.Application'
    }
}
        </pre>



##### To compile the above code



<p>dir\&gt; gradle tasks<br>dir\&gt; gradle assemble<br>dir\&gt; gradle build<br></p>



## Gradle installation | prerequisites



<p>Steps to install gradle&nbsp;:</p>



<ol><li>Install and set the environment variables</li><li>Install gradle and set the environment variables<br>GRADLE_HOME &amp; PATH just as in for jdk</li><li>Verify the gradle installation<br>C:\gradle -v</li></ol>



## Summary



<p>In this tutorial we saw how to use Gradle as a build tool, how to create a gradle build script, how to add dependencies in gradle build file, we learnt how to run a main class file from the gradle build file and its installation.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
