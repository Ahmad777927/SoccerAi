import { Link } from 'react-router-dom'
import './CardDetail.css'



const data1 = [
    {
        id:5,
        span:'Soccer AI',
        title:'Tours',
        img: '/assets/zig-line.png',
        desc : 'TORS are a core feature in SoccerAI, designed to showcase young talent globally. These tours bring together emerging football stars, top clubs, and scouts from around the world.',
        button:'Explore More',
        icon:'/assets/arrow.png',
        iconText:'arrow',
        link:'./tour'
    },
    
    {
        id:6,
        title:'NFT',
        span:'Collection',
        img: '/assets/zig-line.png',
        desc : 'In SoccerAI, NFTs allow players, coaches, and clubs to create digital legacies. These NFTs represent both on-field achievements and career milestones, providing fans and investors with a unique opportunity to own a piece of their journey',
        button:'Explore More',
        icon:'/assets/arrow.png',
        iconText:'arrow',
        card1:'/assets/card1.png',
        card2:'/assets/card2.png',
        card3:'/assets/card3.png',
        card4:'/assets/card4.png',
        link:'./nft'
    },
    {
        id:7,
        img: '/assets/zig-line.png',
        span:'Token',
        title:'Soccer AI',
        desc : 'SoccerAI’s tokens serve as the platform’s currency and reward system, allowing fans, players, and clubs to engage deeper within the ecosystem',
        button:'Explore More',
        icon:'/assets/arrow.png',
        iconText:'arrow',
        coin1:'/assets/coin1.png',
        coin2:'/assets/coin2.png',
        link:'./token'
    },

]

const scrollToTop = () => {
    window.scrollTo(0, 0)
}

const CardDetail = () => {
  return (
    <section className='card-detail-section'>
        <div className='card-detail-area'>
            {data1.map((el)=>(
                <div key={el.id} className='card-detail-info'>
                    <img src={el.img} alt={el.title}/>
                    <h4>{el.title} <span>{el.span}</span> </h4>
                    <p>{el.desc}</p>
                    <div className='card-img'>
                        <img src={el.card1}/>
                        <img src={el.card2}/>
                        <img src={el.card3}/>
                        <img src={el.card4}/>
                    </div>
                    <div className='coin-img'>
                        <img src={el.coin1}/>
                        <img src={el.coin2}/>
                    </div>
                   <Link onClick={scrollToTop} to={el.link}> <button>{el.button} <img src={el.icon} alt={el.iconText}/> </button></Link>
                </div>
            ))}
        </div>
    </section>
  )
}

export default CardDetail