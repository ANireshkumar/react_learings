
import React, { useState } from 'react'
const FormCreation = () => {

    const [formdata,setformdata]=useState({
        email:"",
        password:""
    });

    const handlesubmit=(e)=>{
        e.preventDefault();
        console.log(formdata);

        setformdata({
            email:"",
            password:""
        })
    }
  return (
    <>
    <p>This a form FormCreation</p>
    <p>Controled component</p>
    <form onSubmit={handlesubmit}>
        <h1>Login</h1>
        <input type="mail" placeholder="Enter your mail" value={formdata.email} onChange={(e)=>setformdata({...formdata,email:e.target.value})} />
        <br />
        <input type="password" placeholder="Enter your password" value={formdata.password} onChange={(e)=>setformdata({...formdata,password:e.target.value})} />
        <br />
        <button type="submit">Submit</button>
    </form>

    </>
  )
}

export default FormCreation