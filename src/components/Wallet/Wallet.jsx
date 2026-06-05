import './Wallet.css'
import  {wallets} from '../../data';
import walletimg from '/assets/wallet.png'
// import { Link } from 'react-router-dom';
// import AddWallet from '../AddWallet/AddWallet';



const Wallet = () => {
  return (
<div className='wallet-section'>
 {wallets.length > 0 ? (
 <div >
 <div className="wallet-heading-area">
   <h5>Wallet Name</h5>
   <h5>Wallet Address</h5>
   <h5>Status</h5>
   <h5>Action</h5>
 </div>

 {wallets.map((e, index) => (
 <div className="wallets-detail" key={index}>
     <h5>{e.name}</h5>
     <h5>{e.address}</h5>
     <h5 className="status">{e.status}</h5>
    <div className='action-btn-area'>
         <img src ={e.copy}  alt = 'copy'/>
         <img src ={e.delete}  alt = 'delete'/>
     </div>
 </div>
     ))}
  </div>
  ) 
  : (
    <div className='no-wallet-container'>
    <img src = {walletimg} alt='no-wallet'/>
    <p>No wallet Connected</p>
   {/* <button><Link>Add Wallet</Link></button> */}
  </div>
     )}
    </div>
  )
}

export default Wallet