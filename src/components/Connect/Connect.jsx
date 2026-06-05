import { Link } from 'react-router-dom'
import './Connect.css'
import user1 from '/assets/user1.png'
import user2 from '/assets/user2.png'
import user3 from '/assets/user3.png'
import user4 from '/assets/user4.png'
import Chat from '../Chat/Chat'

const Connect = () => {
  return (
    <div className='connect-section'>
        <div className="connect-container">
            <div className="connect-heading-area">
                <h5>Connect With Peoples </h5>
                <Link>View All</Link>
            </div>
            <div className="connect-details">
                <div className="connect-user-detail">
                    <img src = {user1} alt='user-img'/>
                    <h5>Asad</h5>
                    <p>Paskistan</p>
                    <button><Link>Add Now</Link></button>
                </div>
                <div className="connect-user-detail">
                    <img src = {user2} alt='user-img'/>
                    <h5>Saad</h5>
                    <p>Paskistan</p>
                    <button><Link>Add Now</Link></button>
                </div>
                <div className="connect-user-detail">
                    <img src = {user3} alt='user-img'/>
                    <h5>Mike</h5>
                    <p>England</p>
                    <button><Link>Add Now</Link></button>
                </div>
                <div className="connect-user-detail">
                    <img src = {user4} alt='user-img'/>
                    <h5>Watson</h5>
                    <p>Australia</p>
                    <button><Link>Add Now</Link></button>
                </div>
            </div>
        </div>


        {/********* Recent Chat  ***********/}

        <div className='recent-chat-section'>
        <div className='recent-chat-heading'>
            <h5>Recent Chats </h5>
            <Link>View All</Link>
        </div>

        {/********** Chat Component **********/}

        <Chat/>

        {/********** Chat Component **********/}

        {/********* Recent Chat  ***********/}    
        </div>
        
    </div>
  )
}

export default Connect