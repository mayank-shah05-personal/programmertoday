---
title: "Java 8 - Optional"
slug: "java-8-optional"
date: "2019-02-06 08:00:00"
category: "java-java8"
categoryName: "java-java8"
tags: ["java 8", "Java 8 Optional"]
excerpt: ""
---

<p>A new class Optional in java.util package used to represent a value is present or absent, its main purpose it to keep us away from too many null checks and NullPointerExceptions</p>



<p class="has-text-color has-vivid-cyan-blue-color"><strong>Advantages of using Java 8 Optional :</strong></p>



<ol><li>No more NullPointerException at run-time.</li><li>Develop clean and neat APIs.</li><li>No more Boiler plate code.</li><li>Null checks are not required.</li></ol>



## Various methods in Optional object



<p class="has-text-color has-vivid-cyan-blue-color">1. <strong>Code to retrieve the wrapped value using get API</strong></p>



```java
Optional<String> opt = Optional.of("programmertoday");
String name = opt.get();
```



<p class="has-text-color has-vivid-cyan-blue-color">2. <strong>Basic Methods from Optional</strong></p>



<p>Optional.ofNullable() method : returns a Non-empty Optional if a value present in the given object. Otherwise returns empty Optional.<br>Optional.empty() method : useful to create an empty Optional object.</p>



```java
import java.util.Optional;

public class OptionalBasicExample {
    public static void main(String&#91;] args) {
        Optional<String> gender = Optional.of("MALE");
        String answer1 = "Yes";
        String answer2 = null;
        System.out.println("Non-Empty Optional:" + gender);
        System.out.println("Non-Empty Optional: Gender value : " + gender.get());
        System.out.println("Empty Optional: " + Optional.empty());
        System.out.println("ofNullable on Non-Empty Optional: " + Optional.ofNullable(answer1));
        System.out.println("ofNullable on Empty Optional: " + Optional.ofNullable(answer2));   // java.lang.NullPointerException   System.out.println("ofNullable on Non-Empty Optional: " +    Optional.of(answer2));     
       
        } }
        Output:
        Non - Empty Optional:
        Optional&#91;MALE]
        Non - Empty Optional:
        Gender value :MALE
        Empty Optional:Optional.empty

        ofNullable on Non - Empty Optional:
        Optional&#91;Yes]
        ofNullable on Empty Optional:Optional.empty

        Exception in thread "main" java.lang.NullPointerExceptio
        at java.util.Objects.requireNonNull(Objects.java:203)
        at java.util.Optional.<init> (Optional.java:96)
        at java.util.Optional.of(Optional.java:108)
```



<p class="has-text-color has-vivid-cyan-blue-color"> 3.  <strong>Optional - map and flatMap methods</strong> </p>



<p>Optional.ofNullable() method returns a Non-empty Optional if a value present in the given object. Otherwise returns empty Optional.<br>Optionaal.empty() method is useful to create an empty Optional object.    </p>



```java
import java.util.Optional;

public class OptionalMapFlatMapExample {
    public static void main(String&#91;] args) {
        Optional<String> nonEmptyGender = Optional.of("male");
        Optional<String> emptyGender = Optional.empty();
        System.out.println("Non-Empty Optional:: " + nonEmptyGender.map(String::toUpperCase));
        System.out.println("Empty Optional    :: " + emptyGender.map(String::toUpperCase));
        Optional<Optional<String>> nonEmptyOtionalGender = Optional.of(Optional.of("male"));
        System.out.println("Optional value   :: " + nonEmptyOtionalGender);
        System.out.println("Optional.map     :: " + nonEmptyOtionalGender.map(gender -> gender.map(String::toUpperCase)));
        System.out.println("Optional.flatMap :: " + nonEmptyOtionalGender.flatMap(gender -> gender.map(String::toUpperCase)));
    }
}

Output:
        Non-Empty Optional::Optional&#91;MALE]
        Empty Optional::Optional.empty
        Optional value::Optional&#91;Optional&#91;male]]
        Optional.map::Optional&#91;Optional&#91;MALE]]
        Optional.flatMap::Optional&#91;MALE]
```



<p class="has-text-color has-vivid-cyan-blue-color">4. <strong>Optional - filter method</strong></p>



```java
import java.util.Optional;

public class OptionalFilterExample {
    public static void main(String&#91;] args) {
        Optional<String> gender = Optional.of("MALE");
        Optional<String> emptyGender = Optional.empty(); //Filter on Optional   
        System.out.println(gender.filter(g -> g.equals("male"))); //Optional.empty   
        System.out.println(gender.filter(g -> g.equalsIgnoreCase("MALE"))); //Optional&#91;MALE]   
        System.out.println(emptyGender.filter(g -> g.equalsIgnoreCase("MALE"))); //Optional.empty   
        } 
}
        
Output:
        Optional.empty
        Optional&#91;MALE]
        Optional.empty
```



<p class="has-text-color has-vivid-cyan-blue-color">5. <strong>Optional - isPresent and ifPresent methods</strong></p>



<p>Optional.isPresent() returns true if the given Optional object is non-empty. Otherwise it returns false.<br>Optional.ifPresent() performs given action if the given Optional object is non-empty. Otherwise it returns false                    </p>



```java
import java.util.Optional;

public class OptionalIfPresentExample {
    public static void main(String&#91;] args) {
        Optional<String> gender = Optional.of("MALE");
        Optional<String> emptyGender = Optional.empty();
        if (gender.isPresent()) {
            System.out.println("Value available.");
        } else {
            System.out.println("Value not available.");
        }
        gender.ifPresent(g -> System.out.println("In gender Option, value available."));   //condition failed, no output print   
        emptyGender.ifPresent(g -> System.out.println("In emptyGender Option, value available."));
    }
}

Output:
        Value available.
        In gender Option,value available.
```



<p class="has-text-color has-vivid-cyan-blue-color"><strong>6. Optional - orElse and orElseGet methods</strong></p>



<p>It returns the value if present in Optional Container. Otherwise returns given default value.</p>



```java
import java.util.Optional;

public class OptionalOrElseExample {
    public static void main(String&#91;] args) {
        Optional<String> gender = Optional.of("MALE");
        Optional<String> emptyGender = Optional.empty();
        System.out.println(gender.orElse("<N/A>")); //MALE   
        System.out.println(emptyGender.orElse("<N/A>")); //<N/A>   
        System.out.println(gender.orElseGet(() -> "<N/A>")); //MALE   
        System.out.println(emptyGender.orElseGet(() -> "<N/A>")); //<N/A>   
    }
}

Output:
        MALE
        <N/A>
        MALE
        <N /A>
```



## Summary



<p>In this article we learnt about Java 8 Optional package, its advantages and its variuos methods and implementations.<br>Hope you liked the article !</p>



<hr class="wp-block-separator is-style-dots"/>
