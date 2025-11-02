import axios from 'axios';
import DataTable from 'datatables.net-dt';

import React, { useEffect, useState } from 'react'

const ViewBlog = () => {
    const [blog, setBlog] =useState([]);
    const [oneBlog, setOneBlog] = useState ({tittle: '', description: '', category: '', author:'', datetime: ''})
    useEffect(() =>{
        axios.get(`http://localhost:5000/Blogs`)
        .then(response => setBlog(response.data))
        .catch(error => console.error(error));
        setTimeout (() =>{
            let table = new DataTable ('#myTable');

         })
    })

    const deleteBlog = (iid) =>{
        axios.delete(`http://localhost:5000/Blogs/${iid}`)
        .then((res) => alert('Blog Deleted'))
        .catch((err) => console.log(err))
    }

    const getOneBlog = (iid) => {
        axios.get(`http://localhost:5000/Blogs/${iid}`)
        .then((res) =>setOneBlog(res.data))

    }
    
    const changeData = (e) => {
        setOneBlog({...oneBlog, [e.target.name]: e.target.value})
    }

    const submitHandler = (e) =>{
        e.preventDefault ();
        axios.put(`http://localhost:5000/Blogs/${oneBlog.id}`, oneBlog)
        .then((res) =>alert('Blog Updated'))

    }

  return (
    <div className='container p-5'>
        <h2>Blog : {blog.length}</h2>
        <table id='myTable'  className='table table-bordered'>
          <thead>
            <tr>
                <th>Tittle</th>
                <th>Description</th>
                <th>Category</th>
                 <th>Author</th>
                <th>datetime</th>

            </tr>
          </thead>
          <tbody>
            {
                blog.map((blog, index) => {
                    return(
                        <tr key={index}>
                    <td>{blog.tittle}</td>
                    <td>{blog.description}</td>
                    <td>{blog.category}</td>
                    <td>{blog.author}</td>
                    <td>{blog.datetime}</td>

                    <td>
                        <button onClick={() => getOneBlog(blog.id)} data-bs-target='#update' data-bs-toggle='modal' className='btn btn-primary me-3'><i class="bi bi-pen"></i></button>
                        <button onClick={()=> deleteBlog (blog.id)} className='btn btn-danger me-3 '><i class="bi bi-trash"></i></button>

                    </td>

                        </tr>
                    )
                })
            }
          </tbody>
        </table>

        <div className='modal fade' id='update'>
            <div className='modal-dialog'>
                <div className='modal-content'>
                    <div className='modal-header'>
                        <h5>Update Blog</h5>
                    </div>
                    <div className='modal-body'>
                               
                <form onSubmit={submitHandler}>

                <input name='tittle'value={oneBlog.name} onChange={changeData} placeholder='Tittle Name' className='form-control mb-3'/>
                 <input name='category' value={oneBlog.category}  onChange={changeData} placeholder='Category' className='form-control mb-3'/>
                  <input name='description'value={oneBlog.description} onChange={changeData} placeholder='Description' className='form-control mb-3'/>
                 <input name='author'value={oneBlog.author} onChange={changeData} placeholder='Author' className='form-control mb-3'/>

                   <input type='datetime-local' value={oneBlog.datetime} onChange={changeData}   name='datetime'  className='form-control mb-3'/>
                    <input type='submit' data-bs-dismiss='modal' className='form-control mb-3 text-bg-success'/>
            </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ViewBlog