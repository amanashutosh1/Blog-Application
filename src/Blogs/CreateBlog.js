import axios from 'axios'
import React, { useState } from 'react'

const CreateBlog = () => {
    const [blog, setBlog] = useState({ tittle: '', description: '', category: '', content:'',  author:'', datetime: ''})
    const changeData = (e) => {
        setBlog({...blog,[e.target.name]: e.target.value })
    }

    const submitHandler = (e) =>{
        e.preventDefault();
        console.log(blog);
        axios.post(`http://localhost:5000/New%20Blog`,blog)
        .then(()=>{
            alert('Blog Added Successfully ...')
            setBlog({ tittle:'', description:'', category:'', author:'', content:'',  datetime:''})

        })

        .catch((err) => console.log(err))
    }

  return (
    <div className='container p-5'> 
        <div className='col-lg-6 shadow p-5 mx-auto' >
              <h2 className='text-center'>! Right in Your Way !</h2>
            <form onSubmit={submitHandler}>

                <input name='tittle'value={blog.tittle} onChange={changeData} placeholder='Tittle Name' className='form-control mb-3'/>
                 <input name='category' value={blog.category}  onChange={changeData} placeholder='Category' className='form-control mb-3'/>
                  <input name='description'value={blog.description} onChange={changeData} placeholder='Description' className='form-control mb-3'/>
                 <input name='content'value={blog.content} onChange={changeData} placeholder='Content' className='form-control mb-3'/>

                 <input name='author'value={blog.author} onChange={changeData} placeholder='Author' className='form-control mb-3'/>
                   <input type='datetime-local' value={blog.datetime} onChange={changeData}   name='datetime'  className='form-control mb-3'/>
                    <input type='submit' className='form-control mb-3 text-bg-success'/>
            </form>
        </div>
    </div>
  )
}

export default CreateBlog