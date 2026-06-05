import { Link } from 'react-router-dom'
import CustomCarsouel from '../../components/Carousel/CustomCarsouel'
import './Login.css'
import googleImg from '/assets/google.png'
import googlePlay from '/assets/googleplay.png'
import appStore from '/assets/appstore.png'

const Login = () => {
  return (
    <section className='login-section'>
        <div className="login-container">
            {/***** Left Side Login ******/}
            <div className="left-side-login-container">
                <h2>Social media shared today, tomorrow or by location</h2>
                <CustomCarsouel/>
            </div>
            {/***** Left Side Login ******/}


            {/***** Right Side Login ******/}
                <div className="right-side-login-container">
                   <h5 style={{color:'#fff'}}>Login</h5>  
                   <span style={{color:'#fff'}}>For business, band or celebrity.</span>

                {/****** Field Area *******/}

                <div className='email-field'>
                    <label htmlFor='email-field'>Email or phone number</label>
                    <input type="text" id="email-field" required/>
                </div>

                <div className='password-field'>
                    <label htmlFor='password-field'>Password</label>
                    <input type="password" id="password-field" required/>
                </div>

                <div className="check-box-area">
                    <div>
                    <div className='checkbox-1'>
                        <input type="checkbox" id="remeber-me" />
                        <label style={{color:'#fff'}} htmlFor="remeber-me" >Remember me</label>
                    </div>
                    <div className='checkbox-1'>
                        <input type="checkbox" id="remeber-me" />
                        <label style={{color:'#fff'}} htmlFor="remeber-me">I agree to all the <Link>Terms</Link>  and  <Link>Privacy policy</Link> </label>
                    </div>

                    </div>

                    <Link>Forgot password?</Link>

                </div>
                    {/********** Button Area ************/}

                    <div className="login-btn-area">
                     <button className="create-account">Create account</button>
                        <button className="create-account google-btn"> <img src={googleImg} alt='google-img' width={20}/> Sign-in with google</button>
                    </div>

                    <span style={{display:'flex',justifyContent:'center',gap:'0.4rem',marginTop:'1rem',color:'#fff'}}>Don’t have an account? <Link>Log In</Link></span>

                     {/********** Button Area ************/}

                    <div className='get-from'>
                        <img src={googlePlay} alt='googlePlay'/>
                        <img src={appStore} alt='appStore'/>
                    </div>

                {/****** Field Area *******/}

                </div>
            {/***** Right Side Login ******/}

        </div>
    </section>
  )
}

export default Login