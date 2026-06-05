// import { Link } from 'react-router-dom'
import './OfferCard.css'
import { loadStripe } from '@stripe/stripe-js';




// Initialize Stripe with your publishable key
const stripePromise = loadStripe('pk_test_51NzCxACaNyLpHlDWNyQIShlP0TblffazlgjPoYybyj9HFlsHEz3SLEAh5ngeKi1Q3J5v71w37yGzJM6Z7cRMcBei005BuS2V93');


const OfferCard = () => {

    const priceId = 'price_1QG3x0CaNyLpHlDWcHBPd5EC'; // Replace with your Stripe Price ID

  const handleSubscribe = async () => {
    const stripe = await stripePromise;

    if (stripe) {
      await stripe.redirectToCheckout({
        lineItems: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        successUrl: window.location.origin + '/successSubscript', // URL after successful payment
        cancelUrl: window.location.origin + '/cancelSubscript', // URL if user cancels
      });
    }
  };

    const OfferDetail = [
        {
            id:1,
            price:'$0',
            time:'/month',
            title:'Freemium',
            subTitle:'Earn 5 Tokens for Signing up',
            icon1:'/assets/check.png',
            offer1:'Free Access with basic Features',
            offer2:'5 PAI tokens for every friend you recommend who subscribes',
            button:'Subscribe Now',
        },   
        {
            id:2,
            price:'$5',
            price2:'$60',
            time:'/Year',
            title:'Free 50 PAI Tokens',
            icon1:'/assets/check2.png',
            offer1:'Voting Rights',
            offer2:'50 PAI Tokens',
            offer3:'Become a Premium Member',
            offer4:'Along with other premium \n Membership Insentive',
            button:'Subscribe Now',
            offerText:'Early Bird Offer'
        }
    ]


    

  return (
    <div className='offer-card-details'>
        <div className='offer-card-info'>
            {OfferDetail.map((el)=>(
                <div key={el.id} className='offer-card'>
                    <div className='offer-card-upper-area'>
                        <span className='offer-text' >{el.offerText}</span>
                        <h3> <span>{el.price2}</span> {el.price} <span className='time'>{el.time}</span> </h3>
                        <h2>{el.title}</h2>
                        <span className='sub-title'>{el.subTitle}</span>
                        <ul>
                            <li> <img src={el.icon1} /> {el.offer1}</li>
                            <li> <img src={el.icon1} /> {el.offer2}</li>
                            <li> <img src={el.icon1} /> {el.offer3}</li>
                            <li> <img src={el.icon1} /> {el.offer4}</li>
                        </ul>
                        <button onClick={handleSubscribe}>{el.button}</button>
                    </div>  
                </div>
            ))}
        </div>
    </div>
  )
}

export default OfferCard