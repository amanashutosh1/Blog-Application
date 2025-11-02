import React, { useContext } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { loginStauts } from '../../App'
import AdminLogin from './AdminLogin'

const Dashboard = () => {
   const [login, setLogin] = useContext(loginStauts)
   if (login) {
  return (
   <section className='container-fluid'>
     <div className='row justify-content-center align-items-center g-2'>
        <aside className='col-lg-3'>
            <Link to={``}>
        <button className='btn '>Admin Dashboard</button>
      </Link>
         <Link to={`addBlog`}>
            <button>Add Blog</button>
            </Link>  
            <Link to={`viewBlog`}>
            <button> View Blog</button>
            </Link>
            <button></button>
            <button></button>
            <button></button>

        </aside>
     <div className='col-lg-9'>
        <Outlet />
     </div>

        
     </div>
   </section>
  )
  }
  else{
   return <AdminLogin />
  }
}

export default Dashboard