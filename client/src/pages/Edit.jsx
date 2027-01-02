import React from 'react'
import { useParams } from 'react-router-dom'
import {useState} from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const Edit = () => {

const {id} =useParams();
console.log(id);

const[form,setForm]=useState({
  name:"",
  email:"",

  mobile:""
});

const handleChange=(e)=>{
  setForm({...form,[e.target.name]:e.target.value})
}


const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
        const res= await axios.patch(`http://localhost:5000/api/students/update/${id}`,form);
        console.log(res);
        alert(res.data.msg);
    }catch(er){
        console.log(er);
        alert("not registerd")
    }
}

 const handlefetch = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/students/user/${id}`
      );

      console.log(res);
    //   setData(res.data.data);

      setForm({
        name:res.data.data.name,
        email:res.data.data.email,
        mobile:res.data.data.mobile
      })

    } catch (er) {
      console.log(er);
      alert("Server error");
    }
  };

  useEffect(() => {
    handlefetch();
  }, []);


  return (
    <div>
      <h1>update edit</h1>

       <form onSubmit={handleSubmit}>
     <label htmlFor="name">Enter Your Name</label>
     <input type="text" id="name" name="name" onChange={handleChange} value={form.name}/>
     <br />

     <label htmlFor="email">Enter Your Email</label>
     <input type="email" id="email" name="email" onChange={handleChange} value={form.email} />
     <br />
     
     <br />
        <label htmlFor="mobile">Enter Your Mobile</label>
        <input type="number" id="mobile" name="mobile" onChange={handleChange} value={form.mobile} />
    <br />
    <button type="submit">Submit</button>
   </form>
    </div>
  )
}

export default Edit;
