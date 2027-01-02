
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';

const Show = () => {

  const [data, setData] = useState([]);

  const handlefetch = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5000/api/students/all'
      );

      console.log(res);
      setData(res.data.data);

    } catch (er) {
      console.log(er);
      alert("Server error");
    }
  };

  useEffect(() => {
    handlefetch();
  }, []);


  const handleDelete = async (id) => {

    try{
        const res=await axios.delete(`http://localhost:5000/api/students/delete/${id}`);
        alert(res.data.msg);
        handlefetch();

    }catch(er){
        console.log(er);
        alert("someting went wrong");
    }
  }

  return (
    <>
      <table border="1">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
          </tr>
        </thead>

        <tbody>
         {
            data.map((item,i)=>(
                <tr>

                    <td>{i+1}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.mobile}</td>
                    <td>
                        <button onClick={()=>handleDelete(item._id)}>Delete</button>
                        <Link to={`/edit/${item._id}`}>Edit</Link>
                    </td>
                </tr>
            ))
         }
        </tbody>
      </table>
    </>
  )
}

export default Show
