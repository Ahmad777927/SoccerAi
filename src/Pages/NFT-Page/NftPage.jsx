import { NftPlayer2 } from '../../data'
import './Nftpage.css'


import { Link } from 'react-router-dom'
const NftPage = () => {


  const scrollToTop = () => {
    window.scrollTo(0, 0)
}


  return (
    <section>
    <div className='hero nft-player-hero'>
    <div className='nft-player-card'>
           <div className='nft-player-card-heading'>
           <h3>Player <span>NFT’s</span></h3>
           </div>
           <div className='nft-player-card-container'>
             {NftPlayer2.map((el)=>(
               <div className='nft-player-card-info' key={el.id}>
               <div className='nft-player-card'>
                  <img src={el.card1}/>
                  <img src={el.card2}/>
                  <img src={el.card3}/>
                  <img src={el.card4}/>
                  <Link onClick={scrollToTop} to='/playerdetail' ><button>{el.buttonText}</button></Link>
                </div>
               </div>
             ))}
           </div>
          
         </div>
  </div>

  <div className="lower-hero-section">
  <div className='nft-player-card'>
           <div className='nft-player-card-container'>
             {NftPlayer2.map((el)=>(
               <div className='nft-player-card-info' key={el.id}>
               <div className='nft-player-card'>
                  <img src={el.card1}/>
                  <img src={el.card2}/>
                  <img src={el.card3}/>
                  <img src={el.card4}/>
                  <Link onClick={scrollToTop} to='/playerdetail' ><button>{el.buttonText}</button></Link>
                </div>
               </div>
             ))}
           </div>
          
         </div>
  </div>
 </section>
    
  )
}

export default NftPage