import React, { useState } from 'react'
  import {ContactFormHolder,ContactFormHolder_left,ContactFormHolder_right} from './FormStyle'
  import { Link } from 'react-router-dom'
  import FormInput from '../Contact-form/FormInput'
  import Image from '../../assets/great.svg'
  import Button from './Button' 
    import Password from './Password'

const Login = () => {
  const [data, setData] = useState("")

  return (
     <ContactFormHolder>
        <ContactFormHolder_left>
          <img src={Image} alt="" />
        </ContactFormHolder_left>
        <ContactFormHolder_right>
          <h2>✨GreatMinds</h2>
           <form>
               <FormInput 
               type="text" 
               value = {data}
               onChange = {(e)=>setData(e.target.value)}
               placeholder = "Enter your Email"
               className = "input"
               />
             
               
                 <Password/>
                  <h3>Forgot Password?</h3>
                  <Link to="/Dashboard"><Button text ='LOGIN' className='button'/></Link>
                  <p>Don't have an account? <Link to = "/SignUp "><span>SIGN UP</span></Link> </p>
                
               
             
              
            </form> 
        </ContactFormHolder_right>
     </ContactFormHolder>
  )
}

export default Login