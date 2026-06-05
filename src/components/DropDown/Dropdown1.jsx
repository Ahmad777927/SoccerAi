/* eslint-disable react/prop-types */

import { useState } from 'react';
import './Dropdown.css'
import arrow from '/assets/arrow-new.png'

const Dropdown1 = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);

  
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (item) =>{
    setActiveItem(item)
    setIsOpen(false)
}

    return (
      <div className="dropdown-container">
        <button className="dropdown-button" onClick={toggleDropdown}>
          { activeItem ||  props.title} <img src = {arrow} alt='arrow'/>
        </button>
        {isOpen && (
          <ul className="dropdown-menu1">
            {props.items.map((item, index) => (
              <li key={index} className="dropdown-item1" onClick={()=> handleItemClick(item) }>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };
  

export default Dropdown1