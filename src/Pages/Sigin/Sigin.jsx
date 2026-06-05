import { Link } from 'react-router-dom'
import CustomCarsouel from '../../components/Carousel/CustomCarsouel'
import './Sigin.css'
import googleImg from '/assets/google.png'
import googlePlay from '/assets/googleplay.png'
import appStore from '/assets/appstore.png'

const Sigin = () => {
  return (
    <section className='sign-section'>
        <div className="sign-container">
                {/***** Left Side Sign ******/}
                <div className="left-side-sign-container">
                <h2>Social media shared today, tomorrow or by location</h2>
                <CustomCarsouel/>
            </div>
            {/***** Left Side Sign ******/}

            {/****** Right Side Sign *********/}

            <div className='right-side-sign-container'>
            <h5 style={{color:'#fff'}}>Sign up</h5>  
            <span style={{color:'#fff'}}>For business, band or celebrity.</span>
          

            {/******** Field Area *********/}
            <div className='field-area'>
            <div className='name-field custom-field'>
                <label htmlFor="firtname">First name</label>
                <input type="text"  id="firtname" required/>
            </div>
            <div className='name-field custom-field'>
                <label htmlFor="lastname">First name</label>
                <input type="text"  id="lastname" required/>
            </div>
            <div className='email-field custom-field'>
                <label htmlFor="email">Email or phone number</label>
                <input type="text"  id="email" />
            </div>
            <div className='date-field custom-field'>
                <label htmlFor="date">Date of birth (MM/DD/YY)</label>
                <input type="date"  id="date" />
            </div>
            <div className='password-field custom-field'>
                <label htmlFor="password">Password</label>
                <input type="password"  id="password" required/>
            </div>
            <div className='password-field custom-field'>
                <label htmlFor="confirmpassword">Confirm password</label>
                <input type="password"  id="confirmpassword" required />
            </div>
            </div>

            <div className="check-box-area">
                    <div>
                    <div className='checkbox-1'>
                        <input type="checkbox" id="remeber-me" />
                        <label style={{color:'#fff'}} htmlFor="remeber-me">Remember me</label>
                    </div>
                    <div className='checkbox-1'>
                        <input type="checkbox" id="remeber-me" />
                        <label style={{color:'#fff'}} htmlFor="remeber-me">I agree to all the <Link>Terms</Link>  and  <Link>Privacy policy</Link> </label>
                    </div>

                    </div>

                    <Link style={{color:'#fff'}}>Forgot password?</Link>

                </div>

            {/******** Field Area *********/}

             {/********** Button Area ************/}

             <div className="sign-btn-area">
                     <button className="create-account">Create account</button>
                        <button className="create-account google-btn"> <img src={googleImg} alt='google-img' width={20}/> Sign-in with google</button>
             </div>

                    <span style={{display:'flex',justifyContent:'center',gap:'0.4rem',marginTop:'1rem',color:'#fff'}}>Don’t have an account? <Link to='/login'>Log In</Link></span>

                     {/********** Button Area ************/}

                     <div className='get-from'>
                        <img src={googlePlay} alt='googlePlay'/>
                        <img src={appStore} alt='appStore'/>
                    </div>

            {/****** Right Side Sign *********/}
            </div>
        </div>
    </section>
  )
}

export default Sigin