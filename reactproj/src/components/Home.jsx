import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'100vh' }}>

      <div style={{ backgroundColor:'#ffd6e0', padding:'40px', borderRadius:'20px', textAlign:'center' }}>

        <h1>Welcome</h1>
        <p>This is Home Page</p>

       <Link to="/Login">
        <button style={{ margin:'10px', padding:'10px 20px', borderRadius:'10px', backgroundColor:'#ff8fab' }}>
          Go to Login
        </button>
        </Link>
         <Link to="/Registered">
        <button style={{ margin:'10px', padding:'10px 20px', borderRadius:'10px', backgroundColor:'#cdb4db' }}>
          Go to Register
        </button>
        </Link>

      </div>

    </div>
  )
}

export default Home