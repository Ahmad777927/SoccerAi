
import './Footer.css'
import logo from '/assets/logo.png'
import twitter from '/assets/twitter.png'
import instagram from '/assets/instagram.png'
import youtube from '/assets/youtube.png'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='footer-main-area'>
      <div className="line"></div>
      <section className='footer-section'>
      {/********* upperfooter-area **********/}
      <div className='footer-upperarea' >
       <div className='left-side-footer'>
       <img src={logo} alt="logo" />
        <p>Join our Discord channel or follow us on
          Twitter to keep up to date with our latest work
          and announcements.</p>
          <div className='social-icons'>
            <ul>
              <li><img src={twitter}alt='twitter'/></li>
              <li><img src={instagram}alt='instagram'/></li>
              <li><img src={youtube}alt='youtube'/></li>
            </ul>
          </div>
       </div>

         {/********* List items **********/}

          <div className='list-items'>
              <span>Quick Links</span>
              <ul>
                <li><Link>About</Link> </li>
                <li><Link>Collection</Link></li>
                <li><Link>Roadmap</Link></li>
                <li><Link>FAQs</Link></li>
              </ul>
          </div>
          <div className='list-items'>
              <span>Community</span>
              <ul>
                <li> <Link>How it works!</Link></li>
                <li> <Link>Blockchain</Link> </li>
                <li> <Link>Get in touch</Link></li>
              </ul>
          </div>

         {/********* List items **********/}
      </div>

       {/********* upperfooter-area **********/}


       {/********* lowerfooter-area **********/}

        <div className='lower-footer-area'>
          <div className='left-side-lower-footer-area'>
            <p>Copyright © 2023 Nfthub All Rights Reserved.</p>
          </div>

          <div className='right-side-lower-footer-area'>
              <Link>Privacy policy</Link>
              <Link>Terms of Use</Link>
          </div>

        </div>
        {/********* lowerfooter-area **********/}
        </section>
    </footer>
  )
}

export default Footer