import axios from 'axios';
import React, {useState, useEffect} from 'react';

const Users=()=>{
    const[users, setUsers]=useState([]);
   useEffect(()=>{
    axios.get("http://localhost:4001/enquiries")
    .then((res)=> setUsers (res.data))
    .catch((err)=>  console.log("Failure", err))
   })
    return(
        <div className='container-fluid text-center  row'>
          <h1>List of users</h1>
          <ul>
            {
                users.map((user,index)=>{
                    return(
                        <div className='card flex-column col-4 m-5'  key ={index}>
                            <h1 className="card-title">{user.name}</h1>
                            <p className="card-email">{user.email}</p>
                            <p className="card-phone">{user.phone}</p>
                            <p className="card-address">{user.address}</p>
                        </div>
                    )
                })
            }
          </ul>
        </div>
    )
};
export default Users;