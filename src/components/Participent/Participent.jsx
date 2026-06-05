import { Link } from 'react-router-dom'
import { NftPlayer2 } from '../../data'
import './Participent.css'
import line2 from '/assets/zig-line.png'
import arrow from '/assets/arrow.png'


const Participent = () => {
  return (
    <div className='participent-container'>
        <div className="participent-heading">
        <img src={line2} alt='line'/>
        <h3>Profile of <span> Participators</span></h3>
        </div>

        <div className='nft-player-card-container'>
             {NftPlayer2.map((el)=>(
               <div className='nft-player-card-info' key={el.id}>
               <div className='nft-player-card'>
                  <img src={el.card1}/>
                  <img src={el.card2}/>
                  <img src={el.card3}/>
                  <img src={el.card4}/>
                  <Link><button>{el.buttonText}</button></Link>
                </div>
               </div>
             ))}
           </div>

           <Link ><button className='view-profile'>View all Profiles <img src={arrow} alt = 'arrow'/> </button></Link> 


    </div>
  )
}

export default Participent