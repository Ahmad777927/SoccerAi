import './Konnect.css'
import line2 from '/assets/zig-line.png'
import konnect from '/assets/konnect-logo.png'
import arrow from '/assets/arrow.png'
import { Link } from 'react-router-dom'

const Konnect = () => {
  return (
    <section className='konnection-main-section'>
        <div className='konnection-main-container'>

          {/******** Konnect Heading ********/}
          <div className='konnect-heading-area'>
            <img src={line2} alt='line'/>
            <img src={konnect} alt='konnect-logo'/>
          </div>
          {/******** Konnect Heading ********/}
          <div className='konnect-detail'>
          <p>KONNECT IS A FEATURE OF THE PADEL AI PLATFROM THAT connects the global Padel community, offering tools for networking, engagement, and collaboration. Players, coaches, fans, and brands can use KONNECT to showcase achievements, participate in discussions, and engage with the wider Padel ecosystem. By building a digital hub for Padel professionals and enthusiasts, KONNECT strengthens community ties and fosters a more interconnected global network for the sport.</p>
          <Link><button>Explore More <img src={arrow} alt="arrow"/> </button></Link>
          </div>
        </div>
    </section>
  )
}

export default Konnect