import React, { useState } from 'react'

function Contact() {
  const [msg, setMsg] = useState("")

  const send = () => {
    alert("Message: " + msg)
  }

  return (
    <div className='card' style={{ display:'flex', justifyContent:'center', alignItems:'center' }}>

      <div className='card' style={{ 
        backgroundColor:'#c99d99', 
        height:'600px',
        width:'30%', 
        borderRadius:'20px',
        textAlign:'center',
        marginTop:'20px'
      }}>

        <h1>Contact</h1>

        <label> FullName</label><br/>
        <input 
          placeholder="Full Name" 
          onChange={(e)=>setMsg(e.target.value)} 
          style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }} 
        /><br/>

        <label> Email</label><br/>
        <input 
          placeholder="Email" 
          onChange={(e)=>setMsg(e.target.value)} 
          style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }}
        /><br/>



        <label> Phone number</label><br/>
        <input 
          placeholder="Phone number" 
          onChange={(e)=>setMsg(e.target.value)} 
          style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }}
        /><br/>

        <label> Message</label><br/>
        <input 
          placeholder="Message" 
          onChange={(e)=>setMsg(e.target.value)}       
          style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }}
        /><br/>

        <div style={{ display:'flex', justifyContent:'center', marginTop:'4px'}}>
          <button 
            onClick={send} 
            style={{ height:'50px', width:'160px',borderRadius:'10px', backgroundColor:'#3ac3ec'}}>
            Send
          </button>
        </div>

      </div>
    </div>
  )
}

export default Contact