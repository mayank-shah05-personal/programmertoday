---
title: "How to add bootstrap and other js in angular application"
slug: "how-to-add-bootstrap-css-to-angular-app"
date: "2019-11-26 09:32:18"
category: "angular"
categoryName: "Angular"
tags: []
excerpt: ""
---

<p>In this tutorial we will understand how to add bootsrap css in angular app.</p>



<p>After creating the angular basic app using ng new my-dream-app install the bootstrap using the below command.</p>



## 1. Install bootsrap using npm cli



<p>&gt; npm install bootstrap --save</p>



<p>Type this command from your project directory eg: (c:\workspace\my-dream-app)</p>



<div class="wp-block-image"><figure class="aligncenter size-large is-resized"><img src="/uploads/2019/12/install-bootstrap-css-in-angular-2.png" alt="install-bootstrap-css-in-angular" class="wp-image-434" width="548" height="300"/></figure></div>



<p> Note: In case you see a Warning as below in the snapshot, it means you need to navigate to your project structure and then execute the bootstrap install command, if you see a warning of package.json no such file warning it simply means you must install bootstrap from this directory where the file is present. </p>



<div class="wp-block-image"><figure class="aligncenter size-large is-resized"><img src="/uploads/2019/12/install-bootstrap-css-in-angular.png" alt="install-bootstrap-css-in-angular" class="wp-image-433" width="548" height="306"/></figure></div>



## 2. Add bootstrap css entry in angular.json



<p> Open angular.json file, locate styles and add bootstrap file path to the styles section. Like this,</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-json-styles-add-bootstrap.png" alt="angular-json-styles-add-bootstrap" class="wp-image-431"/></figure></div>



## 3. Verify - bootstrap has been installed successfully or not?



<p>Let’s&nbsp;<strong>add</strong>&nbsp;a table with few extra&nbsp;<strong>bootstrap classes</strong>&nbsp;to see bootstrap is working fine or not</p>



<p><strong>In your app.component.html</strong></p>



<p>add the following html table code:</p>



```java
<div class="container">
  <table class="table table-dark table-hover table-striped">
    <thead class="thead-light">
      <tr>
        <th>Name</th>
        <th>Age</th>       
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Jack</td>
        <td>30</td>
      </tr>
      <tr>
        <td>Jill</td>
        <td>31</td>       
      </tr>
      <tr>
        <td>Robert</td>
        <td>32</td>       
      </tr>
    </tbody>
  </table>
</div>
```



<p> Now You would see this in your browser:&nbsp;<strong>localhost:4200</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-bootstrap-css-table.png" alt="angular-bootstrap-css-table" class="wp-image-430"/></figure></div>



<p> AND&nbsp;<strong>earlier without Bootstrap</strong>, it would look like as shown below:</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="/uploads/2019/12/angular-table-without-bootstrap-css.png" alt="angular-table-without-bootstrap-css" class="wp-image-432"/></figure></div>



## Summary



<p> In this tutorial, we learnt about how to add bootstrap in angular project and how to make use of it by adding a simple bootsrap css classes in html table, Enjoy using bootstrap with angular now, it makes life easier.<br>Hope you liked it! </p>



<hr class="wp-block-separator is-style-dots"/>
