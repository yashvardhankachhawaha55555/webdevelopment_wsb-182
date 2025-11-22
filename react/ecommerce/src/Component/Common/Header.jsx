import React, { useEffect, useState } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router'
import Logo from '../../assets/images/wscube-tech-logo-2.svg'
import axios from 'axios';

export default function Header() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    axios.get(`https://dummyjson.com/products/categories`)
      .then((result) => {
        setCategories(result.data)
      })
      .catch(() => {

      })
  }, []);
  return (
    <>
      <div className='shadow container-fluid position-sticky top-0 z-1 bg-white'>
        <div className='container'>
          <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
              <Link className="navbar-brand" to="/"> <img src={Logo} /></Link>
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarText">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  {
                    categories.map((value, index) => {
                     return(
                        index <= 6
                          ?
                          <li className="nav-item" key={index}>
                            <Link className="nav-link" to={`/products/${value.slug}`}>{value.name}</Link>
                          </li>
                          :
                          ''
                    )
                   })
                  }

                </ul>
                <span className="navbar-text">
                  Navbar text with an inline element
                </span>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}
