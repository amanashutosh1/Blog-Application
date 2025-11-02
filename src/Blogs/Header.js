import React from 'react'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
    <header className="Container-fluid ">

      <nav className="navbar navbar-expand-lg">

        <div className="container">
          <Link className="navbar-brand" to="/">
            <strong>Rana's <em className='text-danger'>Blogs</em></strong>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <Link className="nav-link active text-primary" aria-current="page" to="/">Home</Link>
              </li>
              
            
              <li className="nav-item">
                <Link className="nav-link" to="/newblog">New Blog</Link>
              </li>
  
              <li className='nav-item'>
                <Link className='nav-link' to='/Admin'>Admin</Link>
              </li>
            </ul>
          </div>

               
        </div>
      </nav>
      <div >
      </div>
    </header>
  )
}

export default Header