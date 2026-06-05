import './AddWallet.css'

const AddWallet = () => {
  return (
    <div className='add-wallet-section'>
        <form onSubmit={(e)=> e.preventDefault()}>
        <div className='add-wallet-container'>
           <div className="input-field-area">
            <label htmlFor="wallet-field">Wallet Name</label>
               <input type="text" placeholder='PHANTOM' id='wallet-field' />
           </div>
           <div className="input-field-area">
            <label htmlFor="address-field">Wallet Address</label>
               <input type="text" placeholder='kajggdfiouahfauiyfgaiuhaiuhaidfaiuahdi' id='address-field' />
           </div>
          </div>

          <div className="button-group-area">
              <button>Saved</button>
              <button type='reset'>reset</button>
        </div>

           </form>
    </div>
  )
}

export default AddWallet