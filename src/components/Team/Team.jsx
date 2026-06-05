import { Link } from 'react-router-dom'
import './Team.css'
import line2 from '/assets/zig-line.png'
import arrow from '/assets/arrow.png'

const Team = () => {

    const scrollToTop = () =>{
        window.scrollTo(0,0)
    }

    const teamData = [
        {
            id:1,
            img:'/assets/person.png',
            name:'Bilal Tahhan',
            role:'CEO',
        },
        {
            id:2,
            img:'/assets/person.png',
            name:'Rosheel Baig',
            role:'CTO',
        },
        {
            id:3,
            img:'/assets/person.png',
            name:'Ronald Abate',
            role:'CSO',
        },
        {
            id:4,
            img:'/assets/person.png',
            name:'Ahmed Hamdan',
            role:'Advisor',
        },
    ]

  return (
    <section className='team-main-section'>
        <div className='team-main-container'>

            {/*********** Team Heading Area ***********/}
            <div className='team-section-heading'>
                <img src={line2} alt='line'/>
                <h3>Meet <span>The Team</span></h3>
            </div>
            <div className='team-section'>
             {/*********** Team Heading Area ***********/}
                {teamData.map((el)=>(
                    <div className='team-detail' key={el.id}>
                    <img src={el.img} alt={el.name}/>
                    <h4>{el.name}</h4>
                    <p>{el.role}</p>
                </div>
                ))}
            {/*********** Team Detail Arae ************/}

            </div>
            <Link to='/team'onClick={scrollToTop} ><button>Explore More <img src={arrow} alt="arrow"/> </button></Link>


            {/*********** Team Detail Arae ************/}
        </div>
    </section>
  )
}

export default Team