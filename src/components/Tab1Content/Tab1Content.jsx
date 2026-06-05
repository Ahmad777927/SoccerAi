import { useState } from 'react';
import './Tab1Content.css'



const Tab1Content = () => {

  const [profileImage, setProfileImage] = useState(null);

  const handleImageChange = (e) => {
        if(e.target.files && e.target.files[0]){
        const reader = new FileReader();
        reader.onload = (e) => setProfileImage(e.target.result);
        reader.readAsDataURL(e.target.files[0]) ;
    }
  };

  return (
    <div className='tab-content1-section'>

    <div className='img-upload-container'>
      <div style={{ width: '150px', }}>
        <div className="profile-image-container">
            <img
            src={profileImage || '/assets/upload-img.png'}
            className='img-area'/>
            <label htmlFor="file-input">
            <div className="upload-button" >+</div>
            </label>
            <input
            id="file-input"
            type="file"
            onChange={handleImageChange}
            style={{ display: 'none' }}
            />
        </div>
      </div>
    </div>


    {/********** Form Field Area *************/}

    <form onSubmit={(e)=> e.preventDefault()}>
        <div className='input-field-container'>
           <div className="input-field-area">
            <label htmlFor="name-field"> Full name </label>
               <input type="text" placeholder='Please enter your full name' id='name-field' />
           </div>
           <div className="input-field-area">
            <label htmlFor="email-field"> Email </label>
               <input type="email" placeholder='Please enter your email' id='email-field' />
           </div>
           <div className="input-field-area">
            <label htmlFor="username-field"> Username</label>
               <input type="text" placeholder='Please enter your username' id='username-field' />
           </div>
           <div className="input-field-area">
            <label htmlFor="phone-field"> Phone number </label>
            <div className='phone-div-area'>
           <div className="country-code">+1</div>
               <input type="text" placeholder='Please enter your phone number' id='phone-field' />
           </div>
            </div>
          </div>

          <div className="input-field-area text-area">
            <label htmlFor="bio-field"> Bio</label>
               <textarea placeholder='Write your Bio here e.g your hobbies, interests ETC' id='bio-field' />
           </div>

        <div className="button-group-area">
              <button>Update Profile</button>
              <button type='reset'>reset</button>
        </div>

    </form>

    {/********** Form Field Area *************/}

    </div>
   
  )
}

export default Tab1Content