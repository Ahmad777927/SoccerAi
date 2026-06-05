import { useState } from 'react';
import './Tab3Content.css'
import { Tab, Tabs, Container } from 'react-bootstrap';

import { Link } from 'react-router-dom';
import Wallet from '../Wallet/Wallet';
import AddWallet from '../AddWallet/AddWallet';
import { tokenDetail } from '../../data';



const Tab3Content = () => {
    const [key, setKey] = useState('wallet');
    const [showWallet, setShowWallet] = useState(false);

    const handleShowWallet = () => {
      !setShowWallet(true);
    };


  return (
    <div className='tab3-content-container'>
        <button className='add-wallet-btn' onClick={handleShowWallet}><Link>Add Wallet</Link></button>
   <Container>
    
    <Tabs id="custom-tabs" activeKey={key} onSelect={(k) => setKey(k)} className="mb-3" >

    <Tab eventKey="wallet" title="Wallet">

      {/****** To Show Add Wallet View ********/}

    {showWallet ? <AddWallet/>: <Wallet/>}

    {/****** To Show Add Wallet View ********/}
   
      
    </Tab>

    <Tab eventKey="token" title="Token" className='token-section'>
    {tokenDetail.map((e, index) => (
    <div className="wallets-detail padel-coin-detail" key={index}>
        <h5>{e.name}</h5>
       <div className='token-coin-detail'>
          <h5>{e.desc}</h5>
            <img src ={e.img}  alt = 'padel-coin'/>
        </div>
    </div>
        ))}
    </Tab>
        
      </Tabs>
      
    </Container>
    
    </div>
  )
}

export default Tab3Content