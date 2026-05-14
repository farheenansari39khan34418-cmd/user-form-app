import React, { useState } from 'react'
import { Link } from 'react-router-dom'
function Registered() {
  const [name, setname] = useState("")
    const [email, setemail] = useState("")

      const [Password, setpass] = useState("")
      const [cpass, setcpass] = useState("")
      const [gender, setgender] = useState("")
      const [city, setcity] = useState("")


 
    const send = () => {

  localStorage.setItem('email', email)
  localStorage.setItem('password', Password)

  alert("Registered Successfully")

}

  

  return (
        <div className='card' style={{ 
      display:'flex', 
      justifyContent:'center', 
      alignItems:'center',
      height:'10%',
      marginTop:'20px'
    }}>

    <div className='card' style={{ 
        backgroundColor:'#c99d99', 
        height:'750px',
        width:'35%', 
        borderRadius:'20px',
        textAlign:'center'
      }}>
      <h1>Register</h1>
      <label> FullName</label><br/>
      <input placeholder="Full Name" onChange={(e)=>setname(e.target.value)}          style={{ borderRadius:'10px', height:'60px', width:'80%', margin:'1px auto', display:'block' }} /><br/>
        <label> Email</label><br/>
         <input placeholder="Email" onChange={(e)=>setemail(e.target.value)}                style={{ borderRadius:'10px', height:'60px', width:'80%', margin:'1px auto', display:'block' }}     /><br/>
         <label> Password</label><br/>
          <input placeholder="..." onChange={(e)=>setpass(e.target.value)}           style={{ borderRadius:'10px', height:'60px', width:'80%', margin:'1px auto', display:'block' }}    /><br/>
           <label> confirm Password</label><br/>
          <input placeholder="..." onChange={(e)=>setcpass(e.target.value)}            style={{ borderRadius:'10px', height:'60px', width:'80%', margin:'1px auto', display:'block' }}   /><br/>
           <label> Gender</label><br/>
          <input placeholder="..." onChange={(e)=>setgender(e.target.value)}             style={{ borderRadius:'10px', height:'60px', width:'80%', margin:'1px auto', display:'block' }}  /><br/>
           <label> City</label><br/>
          <input placeholder="..." onChange={(e)=>setcity(e.target.value)}           style={{ borderRadius:'10px', height:'60px', width:'80%', margin:'1px auto', display:'block' }}    /><br/>
         


<div style={{ display:'flex', justifyContent:'center', marginTop:'20px'}}>

<Link to='/Login'>
   <button onClick={send} style={{ height:'60px', width:'160px',borderRadius:'10px', backgroundColor:'#3ac3ec'}}>Register</button>
   </Link>
   </div>      </div>
    </div>
  )
}

export default Registered