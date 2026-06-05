import { useState } from 'react';
import './TokenBuy.css'
import { useNavigate } from 'react-router-dom';

const TokenBuy = () => {

    const [amount, setAmount] = useState('');
    const navigate = useNavigate();

    // Function to handle button click and set the amount
    const handleAmountClick = (value) => {
      setAmount(value);
    };
  
    // Function to handle input change for manual entry
    const handleInputChange = (event) => {
      setAmount(event.target.value);
    };
    const handleSubmit = () => {
        if (amount) {
          // You can also save the amount in state or context if needed
          navigate('/token-purchase');
        } else {
          alert('Please enter an amount!');
        }
      };
      const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
          handleSubmit();
        }
      };

  return (
    <section className='token-buy-main-section'>
    <div className='token-buy-main-container'>
    <h2>You are Buying</h2>
    <div>
      <input type="number" value={amount} onChange={handleInputChange} placeholder="$0" onKeyDown={ handleKeyDown} />
    </div>
    {/* <h4>${amount || 0}</h4> */}
    <span>Soccer AI</span>

    <div className='btn-group'>
      <button onClick={() => handleAmountClick(100)}>$100</button>
      <button onClick={() => handleAmountClick(500)}>$500</button>
      <button onClick={() => handleAmountClick(1000)}>$1000</button>
    </div>

  </div>
  </section>
  )
}

export default TokenBuy