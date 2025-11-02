import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import 'datatables.net-dt/js/dataTables.dataTables.min.js'

import Header from './Blogs/Header';
import Hero from './Blogs/Hero';
import Footer from './Blogs/Footer.'
import Blogs from './Blogs/AllBlogs';
import Routing from './Blogs/Routing';
import AddBlog from './Blogs/Admin/AddBlog';
import ViewBlog from './Blogs/Admin/ViewBlog';
import { createContext, useState } from 'react';


export const loginStauts = createContext ()

function App() {
  const [ login, setLogin ] =useState(false)
  return (
   <div className='container-fluid p-0'>
   <loginStauts.Provider value={[login, setLogin]}>

     <Header /> 
     <Routing/>
    <Footer />   
    </loginStauts.Provider>

 
   </div>
  );
}

export default App;
