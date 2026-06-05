import { chatData } from '../../data'
import './Chat.css'



const Chat = () => {
  return (
    <div className='chat-section'>
        <div className="chat-container">
            {chatData.map((e)=>(
            <div className='chat-detail' key={e.id}>

               <div className='user-img'>
               <img src = {e.userImg} alt={e.userName}/>
               </div>

                 <div className='user-details'>
                    <h5>{e.userName}</h5>
                    <p>{e.textDetail}</p>
                 </div>

                    <div className='text-details'>
                        <p>{e.timeInfo}</p>
                        <span>{e.TextNo}</span>
                    </div>

                </div>
            ))}
        </div>
    </div>
  )
}

export default Chat