import Dropdown from '../DropDown/Dropdown1'
import './Tab5Content.css'
// import arrow from '/assets/arrow-new.png'

const Tab5Content = () => {

    const languages = [
        'Arabic', 'Bengali', 'English', 'French', 'German',
        'Hindi', 'Italian', 'Japanese', 'Javanese', 'Korean',
      ];

  return (
    <section className='tab5-content-section'>
         <div className="content-section">
        <h5>Language</h5>
        <Dropdown title="Select Language" items={languages} />
      </div>
      <div className="content-section">
        <h5>Region</h5>
        <Dropdown title="Region" items={['Asia', 'Europe', 'America', 'Africa']} />
      </div>
      <div className="button-group-area">
            <button>Update Profile</button>
            <button type='reset'>reset</button>
        </div>
    </section>
  )
}

export default Tab5Content