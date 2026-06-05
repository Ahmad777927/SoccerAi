import { Link } from 'react-router-dom'
import './Reward.css'

const Reward = () => {

    const rwdData = [
        {
            id:1,
            point:'01.',
            title:'Quiz Rewards',
            desc:'Padel AI offers interactive quizzes with rewards, engaging players and fans while enhancing their knowledge and connection to the sport.',
            button:'Learn more',
            buttonIcon : '/assets/blue-arrow.png',
            img:'/assets/reward-img.png',
        },
        {
            id:2,
            point:'02.',
            title:'Plays Games and get Rewards',
            desc:'We are creating engaging, interactive educational games where players can learn, compete, and have fun – all while earning tokens along the way',
            button:'Learn more',
            buttonIcon : '/assets/blue-arrow.png',
            img:'/assets/game.png',
        }
    ]


  return (
    <section className='reward-main-section'>
        <div className='reward-main-container'>
            {/******** Reward Heading Area *********/}

            <div className="reward-heading-area">
                <h3>Entertainment & <span>Rewards</span></h3>
            </div>

            {/******** Reward Heading Area *********/}

            {/********* Reward Detail Area *********/}

            <div className='reward-detail-area'>
                {rwdData.map((el)=>(
                    <div className='reward-content' key={el.id}>
                        <div className='left-side-reward-area'>
                            <span>{el.point}</span>
                            <h3>{el.title}</h3>
                            <p>{el.desc}</p>
                           <Link><button>{el.button} <img src={el.buttonIcon}/> </button></Link> 
                        </div>

                        <div className='right-side-reward-area'>
                            <img src={el.img} alt={el.title}/>
                        </div>

                    </div>
                ))}
            </div>

             {/********* Reward Detail Area *********/}
        </div>
    </section>
  )
}

export default Reward