import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Aboutus() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [msg, setMsg] = useState("")

  const send = () => {
    alert("Name: " + name + "\nEmail: " + email + "\nMessage: " + msg)
  }

  return (
    <div className='card' style={{ 
      display:'flex', 
      justifyContent:'center', 
      alignItems:'center',
      height:'100vh'
    }}>

      <div className='card' style={{ 
        backgroundColor:'#c99d99', 
        height:'500px',
        width:'30%', 
        borderRadius:'20px',
        textAlign:'center'
      }}>

        <h1>AboutUs</h1>

        {/* Name */}
        <label> FullName</label><br/>
        <input 
          placeholder="Full Name" 
          onChange={(e)=>setName(e.target.value)} 
          style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }} 
        /><br/>

        {/* Email */}
        <label> Email</label><br/>
        <input 
          placeholder="Email" 
          onChange={(e)=>setEmail(e.target.value)} 
          style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }}
        /><br/>

        {/* Message */}
        <label>Tell About Yourself</label><br/>
        <textarea 
          placeholder="Message"
          onChange={(e)=>setMsg(e.target.value)}
          style={{ borderRadius:'10px', height:'80px', width:'80%', margin:'4px auto', display:'block' }}
        ></textarea><br/>

        <div style={{ display:'flex', justifyContent:'center', marginTop:'4px'}}>

          <Link to='/Contact'>
          <button 
            onClick={send} 
            style={{ height:'50px', width:'160px',borderRadius:'10px', backgroundColor:'#3ac3ec'}}>
            Send
          </button>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Aboutus