import { useState } from 'react'
import './Tab4Content.css'

const Tab4Content = () => {
  const [toggles,setToggles] = useState([false,false,true,false,false,true,false])

  const initialState = [false,false,true,false,false,true,false]

  const handleReset = () => setToggles(initialState)


  const Text = ["General Notification", "Sound", "Notify me when there is a sale", "Notify me when there is an offer", "Notify me when there is an Activity", "New Service Available",'New Tips Available'];


  const handleToggle = (index) =>{
    const newToggles = [...toggles];
    newToggles[index] = !newToggles[index];
    setToggles(newToggles);
  }

  return (
    <div className='tab4-content-container4'>
      <div className="container-4">
        
    <form onSubmit={(e)=>e.preventDefault()}>
    {toggles.map((isToggled, index) => (
        <div className="container-2-content" key={index}>
          <h5>{Text[index]}</h5>
          <div
            className={`toggle-switch ${isToggled ? 'active' : ''}`}
            onClick={() => handleToggle(index)}
          >
            <div className="toggle-knob" />
          </div>
        </div>
      ))}
      
        <div className="button-group-area">
            <button>Update Profile</button>
            <button type='reset' onClick={handleReset}>reset</button>
        </div>
    </form>
      </div>
    </div>
  )
}

export default Tab4Content