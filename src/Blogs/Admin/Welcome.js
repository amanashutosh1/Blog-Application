 import React from 'react';
import useCallApi from './CallApi';

const Welcome = () => {
  const blog = useCallApi('http://localhost:5000/Blogs');

  return (
    <div className='h-100 text-center p-5'>
      <h1>Welcome to Admin Dashboard</h1>
      <div className='row'>
        <div className='col-lg-4'>
          <div className='card'>
            <div className='card-body'>
              <h1>{blog?.length || 0}+</h1>
              <p>Blogs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
