import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'
import logo from '/assets/logo.png'
import arrowDown from '/assets/arrow-down.png'
import { useEffect, useState } from 'react'
import  {FaBars,}  from 'react-icons/fa'
import { RxCross1 } from "react-icons/rx";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {pathname} = useLocation();


  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };


  useEffect(()=>{
      if(!isOpen){
        document.body.style.overflowX = 'hidden'
      }

      else{
        document.body.style.overflowX = 'hidden',
        document.body.style.overflowY = 'hidden'

      }
     
      return ()=>{
        document.body.style.overflow = 'auto'
      }
  },[isOpen])


  useEffect(() => {
    setIsOpen(false); // Close the navigation panel
  }, [ pathname ]);


  return (
    <nav>
      <section className='nav-section'>
      <div className="logo-area">
       <Link to='/'><img src={logo} alt='logo-img'/></Link> 
      </div>

      <div className='menu-btn' onClick={toggleMenu}>
      {isOpen ? <RxCross1 /> : <FaBars/>} 
      </div>
      <ul className='nav-items'>
        <li className='nav-item'><NavLink to='/'>Home</NavLink></li>
        <li className='nav-item'><NavLink to='/nft' >NFT’s</NavLink></li>
        <li className='nav-item'><NavLink to='/token'>Token</NavLink></li>
        <li className='nav-item dropdown'> <NavLink to='/reward'> entertainment <img src={arrowDown} alt='arrow-down'/></NavLink> </li>
        <li className='nav-item'><NavLink to='/tour'>Tours</NavLink></li>
        <li className='nav-item'><NavLink to='/konnect'>Konnect</NavLink></li>
        <li className='nav-item'><NavLink to='/ai'>AI</NavLink></li>
        <li className='nav-item'><NavLink to='/settings'>Settings</NavLink></li>
        <li className='nav-item'><NavLink to='/team'>Team</NavLink></li>
        {/* <li className='nav-item'><NavLink to='/support'>Support</NavLink></li> */}
        <li className='nav-item'><NavLink to='/sigin'> <button className='sigin-btn'>Sign In</button> </NavLink></li>
      </ul>


      {/******* For Mobile View  ********/}

      <ul className={`nav-items mobile-menu ${isOpen ? 'open' : ''}`}>
        <li className='nav-item'><NavLink to='/'>Home</NavLink></li>
        <li className='nav-item'><NavLink to='/nft' >NFT’s</NavLink></li>
        <li className='nav-item'><NavLink to='/token'>Token</NavLink></li>
        <li className='nav-item dropdown'> <NavLink to='/reward'> entertainment <img src={arrowDown} alt='arrow-down'/></NavLink> </li>
        <li className='nav-item'><NavLink to='/tour'>Tours</NavLink></li>
        <li className='nav-item'><NavLink to='/konnect'>Konnect</NavLink></li>
        <li className='nav-item'><NavLink to='/ai'>AI</NavLink></li>
        <li className='nav-item'><NavLink to='/settings'>Settings</NavLink></li>
        <li className='nav-item'><NavLink to='/team'>Team</NavLink></li>
        {/* <li className='nav-item'><NavLink to='/support'>Support</NavLink></li> */}
        <li className='nav-item'><NavLink to='/sigin'> <button className='sigin-btn'>Sign In</button> </NavLink></li>
      </ul>

      {/******* For Mobile View  ********/}

      </section>
    </nav>
  )
}

export default Navbar