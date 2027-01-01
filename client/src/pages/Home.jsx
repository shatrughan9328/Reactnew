import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'


const Home = () => {

const[form,setForm]=useState({
  name:"",
  email:"",
  password:"",
  mobile:""
});

const handleChange=(e)=>{
  setForm({...form,[e.target.name]:e.target.value})
}
console.log(form);

const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
        const res= await axios.post('http://localhost:5000/api/students/register',form);
        console.log(res);
        alert(res.data.msg);
    }catch(er){
        console.log(er);
        alert("not registerd")
    }
}



  return (
   <>
   <h1>Registration Form</h1>
   <form onSubmit={handleSubmit}>
     <label htmlFor="name">Enter Your Name</label>
     <input type="text" id="name" name="name" onChange={handleChange} />
     <br />

     <label htmlFor="email">Enter Your Email</label>
     <input type="email" id="email" name="email" onChange={handleChange} />
     <br />
     <label htmlFor="password">Enter Your Password</label>
     <input type="password" id="password" name="password" onChange={handleChange} />
     <br />
        <label htmlFor="mobile">Enter Your Mobile</label>
        <input type="number" id="mobile" name="mobile" onChange={handleChange} />
    <br />
    <button type="submit">Submit</button>
   </form>
   <Link to="/show">View Students</Link>
   </>
  )
}

export default Home;
