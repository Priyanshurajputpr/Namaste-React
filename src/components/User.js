import { useState } from "react";
const User  = (props)=>{
  const [count , setcount]  = useState(0);
  //const [count2 , setcount2] = useState(2);
  return (
    <div className="user-card">
      <h1> Count : {count} </h1>
      <button onClick={()=>{
        setcount(count+1);
      }}>Count Increase</button> 
     {/* <h1> Count : {count2} </h1> */}
      <h2>{props.name}</h2>
      <h3>Location : {props.location}</h3>
      <h3>Qualification : MCA</h3>
      <h4>Contact : 8543951211</h4>
    </div>
  );
}
export default User;