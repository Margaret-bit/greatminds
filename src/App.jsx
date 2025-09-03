import React from 'react'
   
import Login from './components/Contact-form/Login'
import SignUp from './components/Contact-form/SignUp'
import Dashboard from './components/Contact-form/Dashboard'
import {HashRouter,Routes,Route,  } from 'react-router-dom'
export const App = () => {
  return (
     < HashRouter>
        < Routes>
         <Route path='/' element = { <Login />}/>
         <Route path='/SignUp' element = { <SignUp/>}/>
         <Route path='/Dashboard' element = { <Dashboard/>}/>
         
        </Routes>

     </HashRouter>
   
  )
}
export default App