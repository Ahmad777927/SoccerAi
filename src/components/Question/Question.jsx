import { useState } from "react"
import './Question.css'

const Question = () => {
    const [step, setStep] = useState(1);
    const totalSteps = 5;

    const [form,setForm] = useState({
            firstName: '',
            lastName: '',
            dob: '',
            gender: 'Male',
            email: '',
            phone: '',
            country: '',
            city: '',
            postalCode: '',
            role:'',
            experience:'Beginner',
            play:'Occasionally',
            interest:'Yes',
            professional:'Yes',
            instgram:'',
            twitter:'',
            facebook:'',
            channel:'',
            about:'',
            premium:'Yes'
    })

  // Handler for input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
     setForm((prevData) => ({...prevData, [name]: value, }));
   };

    const nextStep = () => setStep((prevStep)=> prevStep + 1)
    const prevStep = () => setStep((prevStep)=> prevStep - 1) 


    const renderForm = () =>{
        switch (step) {
            case 1:
                return (
                    <div className="case-one-container case-detail">
                        <h2>Tell us about yourself</h2>
                        <p>Personal Information (1/5)</p>
                        <div className="field-area">
                        <input type="text" placeholder="first Name" name="firstName" value={form.firstName} onChange={handleChange}/>
                        <input type="text" placeholder="Last Name" name="lastName" value={form.lastName} onChange={handleChange}/>
                        <input type="number" placeholder="18-09-1995" name="dob" value={form.dob} onChange={handleChange} />
                        <select name="gender form-select">
                            <option value='Male'>Male</option>
                            <option value='Female'>Female</option>
                            <option value="Other">Other</option>
                        </select>
                        </div>

                        <div className="btn-group">
                            <button onClick={nextStep} className="next-btn" > Next</button>
                        </div>
                    </div>
                )                
                
            case 2:
                return(
                    <div className="case-two-container case-detail">
                         <h2>Tell us about yourself</h2>
                         <p>Contact Detail (2/5)</p>
                         <div className="field-area">
                            <input type="email" placeholder="asad.arshad344@gmail.com" name="email" value={form.email} onChange={handleChange} />
                            <input type="number" placeholder="+92 334 5545564" name="phone" value={form.phone} onChange={handleChange} />
                            <input type="text" placeholder="Pakistan" name="country" value={form.country} onChange={handleChange} />
                            <input type="text" placeholder="Lahore" name="city" value={form.city} onChange={handleChange} />
                            <input type="number" placeholder="54000" name="postalCode" value={form.postalCode} onChange={handleChange} />
                         </div>

                        <div className="btn-group">
                            <button onClick={prevStep} className="prev-btn"> Back</button>
                            <button onClick={nextStep} className="next-btn"> Next</button>
                        </div>
                       
                    </div>
                )

                case 3:
                return(
                    <div className="case-three-container case-detail">
                         <h2>Tell us about yourself</h2>
                         <p>Padel Interest (3/5)</p>

                         <div className="field-area">
                            <input type="role" placeholder="Fan, Player, Coach, Club, Other – Please specify" name="role" value={form.role} onChange={handleChange} />

                            <select name="experience">
                                <option value='beginner'>Beginner</option>
                                <option value='advance'>Advance</option>
                                <option value='expert'>Expert</option>
                            </select>

                            <select name="play">
                                <option value='occasionally'>Occasionally</option>
                                <option value='frequently'>frequently</option>
                                <option value='regularly'>Regularly</option>
                            </select>
                            <select name="interest">
                                <option value='yes'>Yes</option>
                                <option value='no'>No</option>
                            </select>
                            <select name="professional">
                                <option value='yes'>Yes</option>
                                <option value='no'>No</option>
                            </select>
                         </div>

                         <div className="btn-group">
                            <button onClick={prevStep} className="prev-btn"> Back</button>
                            <button onClick={nextStep} className="next-btn"> Next</button>
                        </div>

                    </div>
                )

                case 4:
                    return(
                        <div className="case-four-container case-detail">
                         <h2>Tell us about yourself</h2>
                         <p>Social Media  (4/5)</p>
                         <div className="field-area">
                            <input type="text" placeholder="Link..." name="instagram" value={form.instagram} onChange={handleChange} />
                            <input type="text" placeholder="Link..." name="twitter" value={form.twitter} onChange={handleChange} />
                            <input type="text" placeholder="Link..." name="facebook" value={form.facebook} onChange={handleChange} />
                            <input type="text" placeholder="Email, SMS, Social Media" name="channel" value={form.channel} onChange={handleChange} />
                         </div>

                         <div className="btn-group">
                            <button onClick={prevStep} className="prev-btn"> Back</button>
                            <button onClick={nextStep} className="next-btn"> Next</button>
                        </div>

                        </div>
                    )

                    case 5:
                        return(
                            <div className="case-five-container case-detail">
                            <h2>Tell us about yourself</h2>
                            <p>Marketing Insight (5/5)</p>
                            <div className="field-area">
                                <input type="text" placeholder="Answer" name="about" value={form.about} onChange={handleChange} />
                                <select name="premium">
                                    <option value='yes'>Yes</option>
                                    <option value='no'>No</option>
                                </select>
                            </div>
                           
                        <div className="btn-group">
                            <button onClick={prevStep} className="prev-btn"> Back</button>
                            <button onClick={nextStep} className="next-btn"> Next</button>
                        </div>

                            </div>
                        )
                
            default:
                return(
                    <div>
                        <h5 style={{textAlign:'center'}}>Thank you for Submitting your information !!</h5>
                        <button onClick={prevStep} className="prev-btn"> Back</button>
                    </div>
                  
                    
                )
               
        }
    }

     // Calculate progress as a percentage
     const progressPercentage = (step / totalSteps) * 100;

  return (
    <>
       {/* Progress bar */}
       <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

        {renderForm()}
    </>
  )
}

export default Question