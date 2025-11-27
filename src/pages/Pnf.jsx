import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center">
        <h1 className="display-1 fw-bold text-danger">404</h1>
        <h2 className="mb-3">Page Not Found</h2>
        <p className="lead text-muted mb-4">
          Oops! The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to={'/'} className='btn text-white' style={{backgroundColor:'purple'}}>Go to Home</Link>
      </div>
    </div>
  )
}

export default Pnf