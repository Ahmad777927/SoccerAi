import { Carousel } from 'react-bootstrap'
import './CustomCarsouel.css'
import login from '/assets/login-img.png'

const CustomCarsouel = () => {
  return (
    <div className='custom-carsouel1-container'>
         <Carousel>
      <Carousel.Item>
         <img src = {login} alt='login-img' />
       
      </Carousel.Item>
      <Carousel.Item>
      <img src = {login} alt='login-img' />
      
      </Carousel.Item>
      <Carousel.Item>
      <img src = {login} alt='login-img' />
       
      </Carousel.Item>
    </Carousel>
    </div>
  )
}

export default CustomCarsouel