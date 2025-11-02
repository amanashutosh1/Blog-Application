import axios from 'axios';
import React, { useEffect, useState } from 'react'

const AllBlogs = () =>{
    const [data , setData] = useState ([]);
    useEffect(()=>{
      axios.get(`http://localhost:5000/Blogs`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err))  
    })

      
  return (
    <section  className='container-fluid p-0 banner3'>
     <h2 className=' p-5 text-center '> <strong className="mt-5 text-primary"> ! All Blogs ! </strong> </h2>

      <div className='container p-5'>
        <div className='row'>
            {
                data.map((blog, index) =>{
                    return(
                        <div className='col-md-6 col-lg-4 mb-3' key={index}>
                            <div className='card h-100'>
                                <div className='card-header'>
                                    {blog.category}
                                </div>
                                <div className='card-body'>
                                    <h4>{blog.tittle}</h4>
                                    <p>{blog.description}</p>
                                    <strong>Author: <p className='text-danger'>{blog.author}</p></strong>
                                    <p>{blog.datetime}</p>
                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div>
        </div>
    </section>
  )
}

export default AllBlogs