import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log(props);

    this.state = {
      // count : 0,
      // count2 : 2,
      userInfo: {
        name: "Dummy",
        location: "Dummy",
        avatar_url:"Dummy",
      },
    };
    console.log("Child constructor called");
  }
  async componentDidMount() {
    const data = await fetch("https://api.github.com/users/Priyanshurajputpr");
    const json = await data.json();
    console.log(json);
    console.log("Child component did mount called");

    this.setState({
      userInfo: json,
    });
  }
  componentDidUpdate() {
    console.log("Component did update");
  }
  componentWillUnmount() {
    console.log("Component unmount");
  }

  render() {
    console.log("Child render method called");
    // const {name} = this.props;
    // const {count,count2} = this.state;

    const { name, location, avatar_url} = this.state.userInfo;
    return (
      <div className="user-card">
        {/* <h1>Count = {this.state.count}</h1> */}
        {/* <h1>Count = {count}</h1>
     <button onClick={()=>{
     this.setState({count :  this.state.count + 1})
     }}>Count Increase</button> */}

        {/* <h1>Count = {count2}</h1>  */}
        <h2>Name = {name}</h2>
        <h3>Location : {location}</h3>
        <img src={avatar_url} alt="Image" />
        <h3>Qualification : Web Developer</h3>
        <h4>Contact : 8543951211</h4>
      </div>
    );
  }
}
export default UserClass;
