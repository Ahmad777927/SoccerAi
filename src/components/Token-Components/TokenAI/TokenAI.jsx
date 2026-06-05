
import './TokenAI.css'
import line2 from '/assets/zig-line.png'
import coin1 from '/assets/coin1.png'
import { Link } from 'react-router-dom'


const TokenAI = () => {
  return (
    <section className='token-ai-section'>
        <div className="token-ai-container">
            <div className="token-ai-heading">
            <img src={line2} alt='line'/>
                <h1>Soccer AI <span>Token</span></h1>
            </div>

            <div className='token-ai-detail'>
            <div className='token-ai-area'>
                <img src={coin1} alt='coin'/>
                <Link to='/token-buy'><button>Buy Token</button></Link>
            </div>
            <div className='token-ai-area'>
                <img src={coin1} alt='coin'/>
                <Link to='/token-buy'><button>Buy Token</button></Link>
            </div>
            </div>
        </div>
    </section>
  )
}

export default TokenAI