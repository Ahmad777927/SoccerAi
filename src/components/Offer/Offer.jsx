import OfferCard from '../OfferCard/OfferCard'
import './Offer.css'
import line2 from '/assets/zig-line.png'


const Offer = () => {
  return (
    <section className='offer-main-section'>
      <div className='offer-main-contaner'>
        <div className='offer-heading-area'>
            <img src={line2} alt='line'/>
            <h3>Early <span>Bird</span> Limited <span>Offer</span></h3>
        </div>

        {/******** Offer Card Area ********/}

        <OfferCard/>

        {/******** Offer Card Area ********/}
      </div>
    </section>
  )
}

export default Offer