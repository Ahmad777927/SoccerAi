import { Carousel } from 'react-bootstrap'
import './Highlight.css'
// import ReactPlayer from 'react-player'
import video from '/assets/video.png'

const Highlight = () => {
    const videoProperty = [
        {
        id:1,
        title:'video1',
        src : video,
        url:'video',
        },
        {
          id:2,
          title:'video2',
          src : video,
          url:'video',
          light:'video'
          },
          {
            id:3,
            title:'video3',
            src : video,
            url:'video',
            light:'video'
            },
    ]
  return (
    <div className='highlight-main-container'>
        <div className="left-side-highlight">
            <h3>Highlighted <span>Tournaments</span></h3>
        </div>
        <div className="right-side-highlight">
        <Carousel>
        {videoProperty.map((e)=>(
          <Carousel.Item key={e.id}>
              {/* <ReactPlayer
              
              url={e.src}
              width='100%'
              pip={true}
              controls={true}
              playing = {false}
              light = {true}
              /> */}
              <img src={e.src}/>
          </Carousel.Item>
        ))}
      </Carousel>
        </div>
    </div>
  )
}

export default Highlight