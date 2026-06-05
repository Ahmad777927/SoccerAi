
import { useState } from 'react'
import './Tab6Content.css'
import plus from '/assets/plus.png'
import minus from '/assets/minus.png'

const Tab6Content = () => {

    const [click, setClick] = useState([true, false, false, false]); // Track open states for all sections

  const handleClick = (index) => {
    setClick((prevState) =>
      prevState.map((item, i) => (i === index ? !item : false)) // Toggle only the clicked item
    );
  };
  
  const Text = [
    "What is Webflow and why is it the best website builder?",
    "What is your favorite template from BRIX Templates?",
    "How do you clone a template from the Showcase?", 
    "Why is BRIX Templates the best Webflow agency?",
    "When was Webflow officially launched?",
    "How do you integrate Jetboost with Webflow?"
];
  
  return (
    <section className='tab6-content-section'>
    {click.map((isOpen, index) => (
        <div className="detail" key={index}>
          <h5 style={{color:isOpen && '#2CCFA7'}} > {Text[index]}<div className='icon-div' onClick={() => handleClick(index)}><img src={isOpen ? minus : plus} alt={isOpen ? 'Minus Icon' : 'Plus Icon'} /> </div> </h5>
          {isOpen && (
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Dignissimos, consectetur!
            </p>
          )}
          
        </div>
      ))}
    </section>
  )
}

export default Tab6Content