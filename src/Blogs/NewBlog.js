import axios from 'axios';
import { Alert } from 'bootstrap';
import React, { useEffect, useState } from 'react'

const NewBlog = () =>{
    const [data , setData] = useState ([]);
    useEffect(()=>{
      axios.get(`http://localhost:5000/New%20Blog`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err))  
    })

       const deleteNewblog =(iid) => {
    axios.delete(`http://localhost:5000/New%20Blog/${iid}`)
    .then ((res) => Alert('Blog Deleted'))
    .catch((err) => console.log(err))

   }
  
  return (
    <section  className='container-fluid p-0 aman '>
     <h2 className='menu p-5 text-center text-success '> <strong> ! Your Blog !</strong> </h2>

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
                                    <p>{blog.content}</p>
                                    <strong>Author: <p className='text-danger'>{blog.author}</p></strong>

                                    <p>{blog.datetime}</p>
                             <button onClick={() =>deleteNewblog (blog.id)} className='btn btn-danger'><i class="bi bi-trash3"></i></button>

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

export default NewBlog