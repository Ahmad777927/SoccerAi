import Question from '../../components/Question/Question'
import './Success.css'

const Success = () => {
  // // State to keep track of current step and form data
  // const [step, setStep] = useState(1);
  // const totalSteps = 5;
  // const [formData, setFormData] = useState({
  //   firstName: '',
  //   lastName: '',
  //   dob: '',
  //   gender: 'Male',
  //   email: '',
  //   phone: '',
  //   country: '',
  //   city: '',
  //   postalCode: '',
  // });

  // // Handler for input changes
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //    setFormData((prevData) => ({...prevData, [name]: value, }));
  //  };

  // // Function to move to the next step
  // const nextStep = () => setStep((prevStep) => prevStep + 1);

  // // Function to move to the previous step
  // const prevStep = () => setStep((prevStep) => prevStep - 1);

  // Function to render the correct form based on the step
  // const renderFormStep = () => {
  //   switch (step) {
  //     case 1:
  //       return (
  //         <div>
  //           <h2>Tell us about yourself</h2>
  //           <p>Personal Information (1/5)</p>
  //           <input
  //             type="text"
  //             name="firstName"
  //             placeholder="First Name"
  //             // value={formData.firstName}
  //             // onChange={handleChange}
  //           />
  //           <input
  //             type="text"
  //             name="lastName"
  //             placeholder="Last Name"
  //             // value={formData.lastName}
  //             // onChange={handleChange}
  //           />
  //           <input
  //             type="date"
  //             name="dob"
  //             placeholder="Date of Birth"
  //             // value={formData.dob}
  //             // onChange={handleChange}
  //           />
  //           <select name="gender" >
  //             <option value="Male">Male</option>
  //             <option value="Female">Female</option>
  //             <option value="Other">Other</option>
  //           </select>
  //           <button onClick={nextStep}>Next</button>
  //         </div>
  //       );
  //     case 2:
  //       return (
  //         <div>
  //           <h2>Tell us about yourself</h2>
  //           <p>Contact Details (2/5)</p>
  //           <input
  //             type="email"
  //             name="email"
  //             placeholder="Email"
  //             // value={formData.email}
  //             // onChange={handleChange}
  //           />
  //           <input
  //             type="tel"
  //             name="phone"
  //             placeholder="Phone Number"
  //             // value={formData.phone}
  //             // onChange={handleChange}
  //           />
  //           <input
  //             type="text"
  //             name="country"
  //             placeholder="Country"
  //             // value={formData.country}
  //             // onChange={handleChange}
  //           />
  //           <input
  //             type="text"
  //             name="city"
  //             placeholder="City"
  //             // value={formData.city}
  //             // onChange={handleChange}
  //           />
  //           <input
  //             type="text"
  //             name="postalCode"
  //             placeholder="Postal Code"
  //             // value={formData.postalCode}
  //             // onChange={handleChange}
  //           />
  //           <button onClick={prevStep}>Back</button>
  //           <button onClick={nextStep}>Next</button>
  //         </div>
  //       );
  //     // Add more cases for additional steps
  //     default:
  //       return <div>Review your information here...</div>;
  //   }
  // };

  // Calculate progress as a percentage
  // const progressPercentage = (step / totalSteps) * 100;

  return (
    <div className="multi-step-form">
      {/* Progress bar */}
      {/* <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      {renderFormStep()} */}

      <Question/>
     
    </div>
  );
};

export default Success
