import React, { useState } from 'react'
  import {ContactFormHolder,ContactFormHolder_left,ContactFormHolder_right} from './FormStyle'
  import FormInput from '../Contact-form/FormInput'
  import Image from '../../assets/great.svg'
  import Button from './Button' 
  import Password from './Password'
  import { Link } from 'react-router-dom'

const SignUp = () => {
  const [firstname, setfirstName] = useState("")
  const [lastname, setlastname] = useState("")
  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
  return (
     <ContactFormHolder>
        <ContactFormHolder_left>
          <img src={Image} alt="" />
        </ContactFormHolder_left>
        <ContactFormHolder_right>
          <h2>✨GreatMinds</h2>
           <form>
               <FormInput 
               type= "text"
               value = {firstname}
               onChange = {(e)=>setfirstName(e.target.value)}
               placeholder = "First Name"
               className = "input"
               />
             
                 <FormInput
                   type= "text"
                   value= {lastname}
                   onChange={(e) =>  setlastname(e.target.value)}
                   placeholder="Last Name"
                   className="input"
                 />
                 <FormInput
                   type= "text"
                   value= {username}
                   onChange={(e) =>  setusername(e.target.value)}
                   placeholder=" Username"
                   className="input"
                 />
                 <FormInput
                   value={email}
                   type = "text"
                   onChange={(e) => setemail(e.target.value)}
                   placeholder="Enter your Email"
                   className="input"
                 />
                  <Password/>
                 
                 
                  <Button text ='SIGN UP' className='button'/>
                  <p>Already have an account?  <Link to = "/ "><span>LOGIN</span></Link></p>
                
            
              
            </form> 
        </ContactFormHolder_right>
     </ContactFormHolder>
  )
}

export default SignUp