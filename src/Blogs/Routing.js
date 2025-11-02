import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Hero from './Hero'
import AllBlogs from './AllBlogs'
import NoPage from './NoPage'
import AdminLogin from './Admin/AdminLogin'
import Dashboard from './Admin/Dashboard'
import AddBlog from './Admin/AddBlog'
import ViewBlog from './Admin/ViewBlog'
import CreateBlog from './CreateBlog'
import NewBlog from './NewBlog'
import Welcome from './Admin/Welcome'
const Routing = () => {
  return (
    <Routes>


        <Route path="/" Component={Hero } />
       <Route path="/allBlogs" Component={AllBlogs } />
       <Route path='/newblog' Component={NewBlog} />
      <Route path='/createblog'  Component={CreateBlog}/>
        <Route path='/admin' Component={AdminLogin}/>
         <Route path='/dashboard' Component={Dashboard} >
         <Route path='' Component={Welcome} />
              <Route path='addBlog' Component={AddBlog}/>
              <Route path='viewBlog' Component={ViewBlog} />
         </Route>

        
        <Route path='*' Component={NoPage}/>
    </Routes>
  )
}

export default Routing  