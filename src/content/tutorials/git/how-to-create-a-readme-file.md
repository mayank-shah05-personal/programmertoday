---
title: "How to create a README file"
slug: "how-to-create-a-readme-file"
date: "2020-07-11 23:03:21"
category: "git"
categoryName: "Git"
tags: ["How to create a README file", "git readme file", "readme"]
excerpt: ""
---

## How to create README file for your git code



#### What is a README?



<p>A well formatted text file that is used to document important information about your GIT project for any user who starts to use it for the first time.</p>



#### Sample README.md file



<figure class="wp-block-image size-large"><img src="/uploads/2020/07/image-9.png" alt="" class="wp-image-1533"/></figure>



<p>Generally there is just 1 README.md file per project. But if needed it can also be created for each module in a project.</p>



### How to create a README?



<p>Most commonly used format for README files are <strong><em>markdown</em></strong> language. That's why you see a file extension '.md'. markdown language can be thought similar to HTML.</p>



## Steps to create a README.md:



<p>When a new git project is created a blank markdown file README.md file is created automatically.</p>



<ol><li>Open the README.md file using a text editor. You can use text editor like Notepad, notepad++, Sublime etc. <br></li><li>Edit the file using markdown language. Learn markdown language syntax from here.<br></li><li>Commit the file to git to see the preview . Alternatively,  you can use any editor like  Atom, Emacs, Sublime Text<a href="https://github.com/atom/markdown-preview">, </a>Vim to create and preview the file.</li></ol>



<p>You can also directly open the file in Git UI and edit it using the markdown language. Git UI also has an option to Preview the file .</p>



<p>That’s It !</p>



#### Sample README File:



<p>Find below the template of a README.md file written using markdown language syntax.</p>



<p>Copy the below to any text editor to begin creating your README.md file.</p>



```java
# Header H1
Header H1 is used to display the Project heading. 

## Sub Topic Headings H2
Sub Topic Headings H2 is used for sub sections like Configurations, Authors etc.

````
pip install boto
````

The above formatting is used to create a box which can display code or command in a well formatted manner.


## Usage

Below is another example of displaying
````python
import csv

with open("sample.csv","r") as csvinput: # read input csv file
    reader = csv.reader(csvinput) # create a reader
    for row in reader:
        print(row&#91;0])
````
```



<p></p>



<p><strong>OUTPUT README</strong> <strong>:</strong></p>



<p>The output of sample README.md after committing the file in git looks like below.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2020/07/image-7.png" alt="" class="wp-image-1527"/></figure></div>



## Markdown Syntax



<p>As git README.md file is created using markdown language, learning some basic markdown syntax can be very useful to style your README.md file.</p>



<p> Learn syntax for the following most commonly used elements in the git README.md</p>



<ul><li>Text formatting </li><li>List creation</li><li>Code block creation</li><li> Table creation</li></ul>



<p></p>



## Text Formatting:



<p>Bold: To create text as bold enclose it in double stars or double underscore.</p>



<p>Italic :  To create text as bold enclose it in single star or single underscore.</p>



<p><strong><span style="text-decoration: underline;">Syntax</span>:</strong></p>



<p>**bold** OR __bold__</p>



<p>*Italic* OR _Italic_</p>



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<p><strong>bold</strong> OR <strong>bold</strong><br><em>Italic</em> OR <em>Italic</em></p>



## Lists:



<p><strong>Ordered lists</strong>:  Markdown syntax for creating numbered list is just by putting numbers in front of each row. </p>



<p><strong><span style="text-decoration: underline;">Syntax</span></strong>:</p>



<pre class="wp-block-preformatted">1. One
2. Two
3. Three</pre>



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<ol><li>One</li><li>Two</li><li>Three</li></ol>



<p><strong>Unordered lists:</strong> Bulleted lists can be created using star or dashes.</p>



<p><strong><span style="text-decoration: underline;">Syntax 1:</span></strong></p>



<pre class="wp-block-preformatted">* Star is used to create a bullet list item
* Item 2</pre>



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<ul><li>Star is used to create a bullet list item</li><li>Item 2</li></ul>



<p><strong><span style="text-decoration: underline;">Syntax 2:</span></strong></p>



<pre class="wp-block-preformatted">- You can also use Dashes instead of stars
- Parent Item
 - Item 1
 - Item 2</pre>



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<ul><li>You can also use Dashes instead of stars</li><li>Parent Item</li><li>Item 1</li><li>Item 2</li></ul>



## Code Blocks:



<p>Backticks are used to create code blocks .For inline code wrap it in single backticks.</p>



<p><strong><span style="text-decoration: underline;">Syntax</span>:</strong></p>



<p>`variable a = 20`</p>



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<pre class="wp-block-preformatted">variable a = 20</pre>



<p></p>



<p><strong>For multiline code block :</strong> Use spaces for indentation &amp; use 4 backticks for code blocks without indentation:</p>



<p><strong><span style="text-decoration: underline;">Syntax</span>:</strong></p>



```java
if(IndentationRequired)
print(“use 4 spaces”)
```



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<pre class="wp-block-preformatted">    <code>if(IndentationRequired) </code>
        <code>print(“use 4 spaces”)</code></pre>



<p></p>



<p><strong><span style="text-decoration: underline;">Syntax</span>:</strong></p>



```java
````
if(IndentationNotRequired)
print(“use 4 spaces”)
````
```



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<pre class="wp-block-preformatted"><code>if(IndentationNotRequired) </code>
<code>print(“use 4 spaces”)</code></pre>



## Create Tables:



<p>Tables are created using dashes and pipes. Dashes are used to underline the headers and pipes are used to separate the columns.Check the example below.</p>



<p><strong><span style="text-decoration: underline;">Syntax</span>:</strong></p>



```java
Column 1|Column 2
--------------|--------------
Row element| Row element
```



<p><strong><span style="text-decoration: underline;">Output</span>:</strong></p>



<figure class="wp-block-table alignleft"><table><thead><tr><th>Column 1</th><th>Column 2</th></tr></thead><tbody><tr><td>Row element</td><td>Row element</td></tr></tbody></table></figure>



<p>                    </p>



<p>                     </p>



<p></p>



## Summary



<p>In this article, we learnt what is readme and we also learnt how to create a readme file for your project.<br>I hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
