---
title: "Lifecycle  methods in Reactjs"
slug: "lifecycle-methods-in-react"
date: "2020-12-30 01:16:15"
category: "reactjs"
categoryName: "ReactJs"
tags: ["reactjs", "lifecycle methods in react"]
excerpt: ""
---

<p>We will look into lifecycle methods in react. In applications with many components, it’s very important to free up resources taken by the components when they are destroyed.</p>



<p>We can add some code when a components mounts and unmounts.</p>



<p><strong>shouldComponentUpdate </strong>- allows the developer to prevent unnecessary re-rendering of a component by returning false if a render is not required.</p>



<p><strong>mounting </strong>- means when a component is rendered for the first time.</p>



<p><strong>unmounting </strong>- means when the DOM produced by the component is removed.</p>



<p><strong>render </strong>- is the most important lifecycle method and the only required one in any component. It is usually called every time the component's state is updated, which should be reflected in the user interface.</p>



<p>These methods are called “lifecycle methods”.</p>



<p><strong><span class="has-inline-color has-vivid-cyan-blue-color"><span style="text-decoration: underline;">Example</span></span></strong></p>



```java
class Clock extends React.Component {
  constructor(props) {
    super(props);
    this.state = {name: "John"};
  }

  componentDidMount() {
	// do something
  }

  componentWillUnmount() {
	// do something
  }

  render() {
    return (
      <div>
        <h1>Hello, {this.state.name}!</h1>
      </div>
    );
  }
}
```



## Summary



<p>In this article, we learnt about lifecycle methods of react.<br>Please let us know in the comments below about your thoughts and queries.<br>Hope you liked it !</p>



<hr class="wp-block-separator is-style-dots"/>
