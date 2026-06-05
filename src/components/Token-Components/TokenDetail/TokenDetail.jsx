import { Link } from 'react-router-dom'
import './TokenDetail.css'
import { Wallet } from '../../../data'
const TokenDetail = () => {
  return (
    <section className='token-detail-section'>
        <div className='reward-detail-area'>
                {Wallet.map((el)=>(
                    <div className='reward-content' key={el.id}>

                    <div  className='right-side-reward-area'>
                        <img src={el.img} alt={el.title}/>
                    </div>
                    
                    
                    <div  className='left-side-reward-area'>
                            <span>{el.point}</span>
                            <h3>{el.title}</h3>
                            <p>{el.desc}</p>
                           <Link><button>{el.button} <img src={el.buttonIcon}/> </button></Link> 
                        </div>

                      

                    </div>
                ))}
                </div>
    </section>
  )
}

export default TokenDetail