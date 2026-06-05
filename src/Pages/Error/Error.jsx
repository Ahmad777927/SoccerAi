
import { Link } from 'react-router-dom'
import './Error.css'

const Error = () => {
  return (
    <div className='error-container'>
        <h1>Oops 404 Not Found</h1>
        <p>Lost !!! Click Below to redirect to website</p>
       <button><Link to='/' >Goto HomePage</Link></button>
    </div>
  )
}

export default Error