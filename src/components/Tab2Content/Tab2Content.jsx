import { useState } from 'react';
import './Tab2Content.css'

const Tab2Content = () => {
    const [toggles, setToggles] = useState([false, true, false, false]);

  
    
  const initialStates = [false, true, false, false]
  const Text = ["Remember me", "Biometric ID", "Face ID", "Google Authenticator"];

    const handleToggle = (index) => {
        const newToggles = [...toggles];
        newToggles[index] = !newToggles[index];
        setToggles(newToggles);
      };
    
    
  const handleReset = () =>{
    setToggles(initialStates)
  }
 

  return (
    <div className='tab2-container2'>
    <div className="container2">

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

export default Tab2Content