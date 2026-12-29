---
title: "Git Merge Vs Rebase"
slug: "git-merge-vs-rebase"
date: "2019-07-06 03:18:00"
category: "git"
categoryName: "Git"
tags: ["Git", "Git Repository", "Git merge", "Git Rebase", "Git merge vs rebase"]
excerpt: ""
---

## When to use git merge ?



<p>Use it as a default scenario when you don't want to bother about the commit history and want to avoid problems, anyways it comes as default with&nbsp;<strong>git pull</strong>.<br></p>



## When to use git rebase ?



<hr class="wp-block-separator"/>



<p>Use it to make your commit history look more clear and consistent.</p>



<p>Can be used for temporary local branches(like feature branches).</p>



<p>You can use&nbsp;<strong>git rebase -i(interactive)</strong>&nbsp;for rewriting the local commit histories into a neat one before you push it to the remote repository.<br></p>



## Difference between Merge and Rebase -&nbsp;When to use what



<hr class="wp-block-separator"/>



<figure class="wp-block-table"><table><thead><tr><th>Git Merge</th><th>Git Rebase</th></tr></thead><tbody><tr><td>git merge apply all the unique commits from one branch to the other in one commit</td><td>git rebase takes all the unique commits from both the branches and applies them one by one</td></tr><tr><td>merge does not rewrite any commit history but just add one new one</td><td>rebase rewrites the commit history but doesn't create extra commit to merge</td></tr></tbody></table></figure>



## Summary



<p>In this tutorial we looked into the difference between git merge and git rebase and when to use what.<br>Hope you liked it!</p>



<hr class="wp-block-separator is-style-dots"/>
