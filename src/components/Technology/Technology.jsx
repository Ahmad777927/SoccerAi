import { Link } from 'react-router-dom'
import './Technology.css'
import line2 from '/assets/zig-line.png'

const Technology = () => {

    const techData = [
        {
            id:1,
            title:'BLOCKCHAIN',
            desc:'With blockchain integration, we ensure data security and privacy for clubs, players, and coaches, safeguarding sensitive information with transparency and immutability.',
            img: '/assets/blockchain.png',
            buttonText:'Explore More    ',
        },
        {
            id:2,
            title:'Data AI',
            desc:'Using data and AI, we deliver valuable insights to enhance performance and success for players, coaches, clubs, and fans.',
            img: '/assets/data.png',
            buttonText:'Explore More',
        }
    ]


  return (
    <div className='technology-section'>
        <div className='technology-section-heading'>
          <img src={line2} alt='line'/>
            <h3>AI <span>Technology</span></h3>
        </div>

        {/******* Card Detail *******/}

        <div className='technology-card-detail'>
        {techData.map((el)=>(
             <div  key={el.id} className='technology-card-info'>
             <img src={el.img} alt={el.title}/>
                <h4>{el.title}</h4>
                <p>{el.desc}</p>
               <Link><button>{el.buttonText}</button></Link>
             </div>
        ))}
        </div>

        {/******* Card Detail *******/}
    </div>
  )
}

export default Technology