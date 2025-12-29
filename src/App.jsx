
import { useState,useEffect } from 'react'
import Card from './card'

import './App.css'


//api.github.com/users/taylorotwell
//api.github.com/users?since-6000&per_page=20
//api.github.com/users?per_page=${count}
//https://api.github.com/users?since=1000000&per_page=10
function App(){

const[profile,setProfile]=useState([]);
useEffect(()=>{
    let pro=Math.floor(Math.random()*500)


async function generateProfile(){

  const response= await fetch(`https://api.github.com/users?since=${pro}&per_page=50`)
  const data= await response.json();
  setProfile(data);
}


  generateProfile();
},[])
console.log(profile)
   
  //header
 return( <>
 <div className="header">
   <h1>GITHUB PROFILE VIEWER</h1>

 </div>
  
   <div className='boD'>

    {
      profile.map((value)=>(
        <Card key={value.id} image={value.avatar_url} name={value.login}/>
      ))
    }
   

   </div>
  
    

   <div className="footer">
       <p>@copyright 2025</p>
   </div>
  


 </>

 )

 





}


export default App
