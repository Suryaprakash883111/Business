 import axios from 'axios';
import {React, useState} from 'react'


const Enquiry = () => {
const [name,setName]= useState("");
const [email,setEmail]= useState("");
const [phone,setPhone]= useState("");

const SubmitHandler = (k)=>{
    k.preventDefault();
    axios.post("http://localhost:4000/enquries",{
        name: name,
        email: email,
        phone: phone
    })
    .then((res)=>alert("Enquiry submitted successfully!"))
    .catch((err)=>alert("failure submitting enquiry."));
}


  return (
    <div>
      <h1>Enquiry Form</h1>
      <form onSubmit={SubmitHandler}>
        <div className='form-group mb-2'>
          <label>Name: <span className='text-danger'>*</span></label>
          <input className="form-control w-50 text-center mx-5" type="text" onChange ={(k)=>setName(k.target.value)} name="name" required />
        </div>
        <div className='form-group mb-2'>
          <label>Email:</label>
          <input className="form-control w-50 text-center mx-5" type="email" onChange={(k)=>setEmail(k.target.value)} name="email" required />
        </div>
        <div className='form-group mb-2'>
          <label>Phone:</label>
          <input className="form-control w-50 text-center mx-5" type="tel" onChange={(k)=>setPhone(k.target.value)} name="phone" required />
        </div>
        <button className='btn btn-primary' type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Enquiry
