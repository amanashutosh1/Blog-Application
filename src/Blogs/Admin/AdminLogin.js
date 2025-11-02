import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginStauts } from '../../App'

const AdminLogin = () => {
  const [ login , setLogin ] = useContext(loginStauts)
    const [ details , setDetails] = useState ({ email: '', password: '' })
    const navigate = useNavigate ()
    const changeDetails = (e) => {
        setDetails({...details, [e.target.name]: e.target.value })

    }

    const submitHandlear = (e) => {
        e.preventDefault()
        console.log(details);
        const { email, password }= details
        if (email === 'amanashutosh18@gmail.com' && password === 'Rana!!@@##') {
            alert('Login Successfull')
            navigate('/dashboard')
            setLogin(true)
        }

        else {
            alert ('Invalid Credentials')
        }

    }
  return (
    <div className='container p-5'>
    <div className='col-lg-6 mx-auto shadow p-5'> 
        <h2 className='mb-3 text-center'>Admin Login</h2>
         <form onSubmit={submitHandlear}>
            <input type='email'name='email' onChange={changeDetails}  placeholder='Email Address' className='form-control mb-3'/>
           <input type='password' name='password' onChange={changeDetails} placeholder='Password' className='form-control mb-3'/>
            <input type='submit' value={`Access Dashboard`} className='form-control mb-3 text-bg-secondary'/>


         </form>

     </div>
    </div>
  )
}

export default AdminLogin