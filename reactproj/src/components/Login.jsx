import { useState } from "react"
import { Link } from "react-router-dom"

function Login(){
const[name,setname]=useState('')
const[email,setemail]=useState('')
const[Password,setpass]=useState('')

const send=()=>{
const e=localStorage.getItem('email')
const p=localStorage.getItem('password')
if(e===email && p===Password){
  alert('login success')

  }else{
    alert('wrong')

}
}

  return(
    <>
        <div className='card' style={{ 
      display:'flex', 
      justifyContent:'center', 
      alignItems:'center',
      height:'100vh'
    }}>
    <div className='card'style={{ 
        backgroundColor:'#c99d99', 
        height:'500px',
        width:'30%', 
        borderRadius:'20px',
        textAlign:'center'
      }}>
      <label> FullName</label><br/>
      <input type="text "   onChange={(e)=>setname(e.target.value)}    style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }}  ></input><br/>
      <label>Email</label><br/>
            <input type="text"   onChange={(e)=>setemail(e.target.value)}         style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }} ></input><br/>
            <label> Password </label><br/>
      <input type="text" onChange={(e)=>setpass(e.target.value)}        style={{ borderRadius:'10px', height:'50px', width:'80%', margin:'4px auto', display:'block' }}           ></input>
     
     




<div style={{ display:'flex', justifyContent:'center', marginTop:'20px'}}>
  <Link to='/Aboutus'>
  <button onClick={send} style={{ height:'60px', width:'160px',borderRadius:'10px', backgroundColor:'#3ac3ec'}}>Login</button>
</Link>
</div>   
</div> 

    </div>
    </>
  )
}

export default Login