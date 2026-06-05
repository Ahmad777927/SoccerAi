/* eslint-disable react/prop-types */

import './Hero.css'
import community from '/assets/community.png'
import { Link } from 'react-router-dom'

import { loadStripe } from "@stripe/stripe-js";
import { useState } from 'react';






let stripePromise;

const getStripe = () => {
  if (!stripePromise) {
    ////// This is the test Mode Publick Key ///////
    stripePromise = loadStripe('pk_test_51NzCxACaNyLpHlDWNyQIShlP0TblffazlgjPoYybyj9HFlsHEz3SLEAh5ngeKi1Q3J5v71w37yGzJM6Z7cRMcBei005BuS2V93');
  }
  return stripePromise;
};




const Hero = ({heading,span,desc,buttonText,buttonIcon,heroImg,heroImg2, width1,gap,purchase,cart,homeDisplay,buttonIconDisplay,textImg,}) => {



  //////// Stripe Client Side Only /////////

  const [stripeError, setStripeError] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const item = {
    price: "price_1NzDQ4CaNyLpHlDWxEUOzUTJ",
    quantity: 1
  };

  const checkoutOptions = {
      lineItems: [item],
      mode: "payment",
      successUrl: `${window.location.origin}/success`,
      cancelUrl: `${window.location.origin}/cancel`
    };

  const redirectToCheckout = async () => {
      setLoading(true);
      console.log("redirectToCheckout");
  
      const stripe = await getStripe();
      const { error } = await stripe.redirectToCheckout(checkoutOptions);
      console.log("Stripe checkout error", error);
  
      if (error) setStripeError(error.message);
      setLoading(false);
    };
  
    if (stripeError) alert(stripeError);

    //////// Stripe Client Side Only /////////

  return (
     <section className='main-hero-section'>
       <div  className='main-hero-section-container' style={{gap:gap}}>
   
      <div className='left-side-section'>
            <img src = {textImg} className='konnect-img-text' style={{display:homeDisplay}} alt='konnect'/>
            <h1> {heading} <br /> <span>{span}</span></h1>
            <p>{desc}</p>
           

        <div className='community-section' >
          <img src={community} alt='community'/>
          <div className='community-detail'>
            <h2>47k+</h2>
            <span>Community members</span>
          </div>
        </div>

      <Link to='/ai' ><button className='padel-btn'> <img src={buttonIcon} alt='padel' style={{display:buttonIconDisplay}}/>{buttonText}</button></Link> 
      

      {/******** For Player Detail  *********/}
      {/* <Link to='/' style={{display:homeDisplay}}><button className='player-detail-btn' onClick={redirectToCheckout} disabled={isLoading} style={{marginRight:'1rem'}}>{purchase}</button></Link>  */}
     <button
  className="player-detail-btn"
  onClick={redirectToCheckout}
  disabled={isLoading}
  style={{display:homeDisplay,marginRight:'1rem'}}
>
  {isLoading ? "Processing..." : purchase}
</button>
      <Link to='/' style={{display:homeDisplay}} ><button className='player-detail-btn-outline'>{cart}</button></Link> 
      {/******** For Player Detail  *********/}
        </div> 
    

          <div className='right-side-section'style={{gap:gap}} >
            <img src={heroImg} style={{ width: width1,}} className='nft-hero-section ' alt='hero-image'/>
            <img src={heroImg2} style={{ width: width1, display:homeDisplay}}alt='hero-image'/>
        </div> 
     
       </div>

     


    </section> 
  )
}

export default Hero