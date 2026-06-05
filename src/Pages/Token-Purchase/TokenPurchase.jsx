import './TokenPurchase.css'
import coin from '/assets/coin1.png'

import { useNavigate } from 'react-router-dom';

const TokenPurchase = () => {

  const navigator = useNavigate()

  const handleback = () =>{
    navigator(-1)
  }
  return (
<section className='token-buy-main-section'>
    <div className='token-buy-main-container'>
    <h2>CONGRATS</h2>
    <span> <img src={coin} alt='coin' width={60} /> 1.344</span>
    <p style={{color:'#fff',fontSize:'1.6rem',fontWeight:'600'}}>You Buy Soccer Ai Token of 70$</p>
    <button onClick={handleback} style={{backgroundColor:'#2CCFA7',width:'8rem',margin:'-1rem auto',borderRadius:'10px',color:'#fff',height:'2.4rem',border:'none'}}>Back</button>
  </div>
 </section>
  )
}

export default TokenPurchase