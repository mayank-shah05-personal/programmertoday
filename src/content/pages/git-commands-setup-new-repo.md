---
title: "Git Overview and commands to setup new Repository"
slug: "git-commands-setup-new-repo"
date: "2020-08-09 09:57:00"
type: "page"
---

<p>Git is the most widely used version control system. Git source project was developed in 2005 by Linus Torvalds, he is the creator of the linux operating kernel.</p>



## Benefits of version control ?



<p>1. A complete change history of each and every file</p>



<p>2. Branching and merging - individuals can work in there branch and merge to common</p>



<p>3. Traceability - using it each change can be traced.<br></p>



## Git over SVN



<p>Git supports branching and tagging unlike svn</p>



<p>Git ensures authentic content history of your source code.<br></p>



## Git Commands to setup new repositoryCommand line instructions



<p><code><strong>Git global setup<br></strong>git config --global user.name "john"<br>git config --global user.email "john.******@gmail.com"<br><br><strong>Create a new repository<br></strong>git clone https://gitlab.com/johnDoe/web*****Project.git<br>cd web-tutorialsite<br>touch README.md<br>git add README.md<br>git commit -m "add README"<br>git push -u origin master<br><br><strong>Existing folder<br></strong>cd existing_folder<br>git init<br>git remote add origin https://gitlab.com/johnDoe/web*****Project.git<br>git add .<br>git commit -m "Initial commit"<br>git push -u origin master<br><br><strong>Existing Git repository<br></strong>cd existing_repo<br>git remote rename origin old-origin<br>git remote add origin https://gitlab.com/johnDoe/web*****Project.git<br>git push -u origin --all<br>git push -u origin --tags</code></p>



## Git Command to point to another Repository



<p>For example to point to a new repository, earlier being repo A and new one being repo B.</p>



<pre class="wp-block-preformatted"><strong>git remote set-url origin &lt;repo B - url></strong></pre>



## Git Command to force push



<p>This is used when you want to push your fresh changes to any remote branch, neglecting others commits or code which are already there in the remote repository.</p>



<p>When to use : Situation comes when sometimes other contributors push in there changes to a branch in which you are also working on and they mess up the code. In short they messed up something which you don't like or is wrong and changes are many, then a quick solution to this would be to overwrite there changes and push your code forcefully to the remote repo.</p>



<pre class="wp-block-preformatted"><strong>git push --force origin</strong></pre>



## Summary



<p>In this tutorial we looked into the history of git, its benefits and learnt to create a new git repository use what.<br>Hope you liked it!</p>



<hr class="wp-block-separator is-style-dots"/>
