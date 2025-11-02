import React from 'react'
import { Link } from "react-router-dom"

import { Card } from 'antd';
const { Meta } = Card;
const Hero = () => {
  return (
    <section className='container-fluid p-5 banner '>
      <h1 className='text-center menu'> <strong> ! Welcome to Blogs ! </strong> </h1>

  <div className='text-center p-5'>      
    <Link to={'/createblog'}>  
    
        <button className=' btn btn-warning me-3' >Create Blog</button>

    </Link>
      
      <Link to={'/allblogs'}>
            <button className='btn btn-success me-3' >Browse Blogs</button>
            </Link>
               
               <Link to={'/newblog'}>
            <button className='btn btn-dark'>New Blog</button>
            </Link>
            </div>

          


 <Card
    hoverable
  >
    <Meta title="Daily Yoga Routine for Beginners"  description="Dive into the world of web development, JavaScript, and modern frameworks like React. Whether you're a beginner or an experienced coder, you'll find tutorials, tips, and ideas to sharpen your skills and stay up to date." />
  </Card>

 <Card
    hoverable
  >
    <Meta title=" Programming & Development Blog" description="This blog is your go-to resource for clear, practical programming content. We publish tutorials, how-to guides, and thoughts on building real-world applications with React, Node.js, and more." />
  </Card>

   <Card
    hoverable
  >
    <Meta title=" Educational Blog (Beginner Friendly)" description="Start Learning, Keep Building. Explore step-by-step guides, beginner-friendly explanations, and useful resources on JavaScript, React, and front-end development. Perfect for those starting their coding journey. " />
  </Card>

  </section>

  
  )
}

export default Hero