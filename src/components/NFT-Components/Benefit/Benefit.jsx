import './Benefit.css'
import line2 from '/assets/zig-line.png'
import { NftCard, NftPlayer2} from '../../../data'
import { Link } from 'react-router-dom'
import arrow from '/assets/arrow.png'


const Benefit = () => {

  const scrollToTop = () => {
    window.scrollTo(0, 0)
}
 
  return (
    <section className='nft-benefit-main-section'>
        <div className="nft-benefit-main-container">

            {/********** Benefit Area ***********/}

            <div className="nft-benefit-heading">
                <img src={line2} alt='line'/>
                <h3>Utilities and <span>Benefits</span></h3>
                <p>Each PadelAI NFT offers a range of UNIQUE utilities, providing tangible and experiential benefits to the holders. These utilities are designed to enhance the fan experience, create unique opportunities for engagement, and offer potential financial returns. The utilities available through PadelAI NFTs include:</p>
            </div>

             {/********** Benefit Area ***********/}

            {/*********** Card Area *******/}

            <div className='custom-card-area'>
              {NftCard.map((el)=>(
                <div className='custom-card-info' key={el.id}>
                    <h4>{el.title}</h4>
                    <p>{el.desc}</p>
                </div>
              ))}
            </div>
           
            {/*********** Benefit Card Area *******/}

            {/*********** NFT Player Card Area ***********/}
            <div className='nft-player-card'>
              <div className='nft-player-card-heading'>
              <img src={line2} alt='line'/>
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
                     <Link onClick={scrollToTop} to='/playerdetail'><button>{el.buttonText}</button></Link>
                   </div>
                  </div>
                ))}
              </div>
              <Link onClick={scrollToTop} to='/nftpage'><button className='explore-btn'>Explore Nft <img src={arrow} alt = 'arrow'/> </button></Link>
            </div>
            {/*********** NFT Player Card Area ***********/}

        </div>
    </section>
  )
}

export default Benefit