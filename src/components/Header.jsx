import React from 'react'
 import './style.css'
  import Container from 'react-bootstrap/Container'; 
  import Navbar from 'react-bootstrap/Navbar'; 
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
  function Header()
   { 
  const {carts} = useSelector((state)=>state.allCart);

    console.log("eeeee",carts)
    return ( <> 
   <Navbar style={{ height: '60px', background: 'black', color: 'white' }}>
     <Container className="d-flex justify-content-between align-items-center"> 
        <NavLink to="/" className='text-decoration-none text-light mx-2'>
        <h1 className='text-light'>Ecommerce</h1> 
         </NavLink>
       <NavLink to="/cart" className='text-decoration-none text-light mx-2'>
         <div> <span className='fa-stack fa-2x has-badge' data-count={carts.length}> 
            <i className="fa-solid fa-cart-shopping"></i>
             </span> 
             </div>
       </NavLink>
              </Container>
               </Navbar> 
               </> 
               )
             }
         export default Header