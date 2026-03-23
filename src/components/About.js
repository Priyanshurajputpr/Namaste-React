import UserClass from "./UserClass";
// import User from "./User";
import React from "react";

class About extends React.Component{
constructor(props){
  super(props);
  console.log("Parent constructor called");
}
componentDidMount(){
  console.log("Parent Component did mount called");
}
render(){
  console.log("Parent render method called");
  return(
    <div className="about">
      <h1>About Us</h1>
      <UserClass name={"Elon Musk"} location ={"US"}></UserClass>
     
    </div>
  );
}
}


export default About;