import './Map.css'
import line2 from '/assets/zig-line.png'
import map from '/assets/map2.png'


const Map = () => {
  return (
    <div className='map-section'>
        <div className="map-container">
            <div className="map-heading">
                <img src={line2} alt='line'/>
                <h3>World <span>Map</span></h3>
            </div>

            {/******** Map Continer *********/}

            <div className="map-area">
                <img src = {map} alt='map'/>
            </div>

            {/******** Map Continer *********/}

        </div>
    </div>
  )
}

export default Map