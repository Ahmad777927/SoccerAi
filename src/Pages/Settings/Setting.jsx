// import { useEffect } from 'react';
// import OfferCard from '../../components/OfferCard/OfferCard';
import Tab1Content from '../../components/Tab1Content/Tab1Content';
import Tab2Content from '../../components/Tab2Content/Tab2Content';
import Tab3Content from '../../components/Tab3Content/Tab3Content';
import Tab4Content from '../../components/Tab4Content/Tab4Content';
import Tab5Content from '../../components/Tab5Content/Tab5Content';
import Tab6Content from '../../components/Tab6Content/Tab6Content';
import './Setting.css'
import { Tab, Nav } from 'react-bootstrap';

const Setting = () => {

  // useEffect(()=>{

  //   document.body.classList.add('no-scroll');

  //   return () => {
  //     document.body.classList.remove('no-scroll');
  //   }

  // },[])

  return (
    <section>
      <div className='hero section-overlay'>

   {/******** For displaying Card if Not Signed In *********/}
   {/* <div className="overlay"></div>
      <div className='offer-card1'>
      <OfferCard/>
    </div> */}
     {/******** For displaying Card if Not Signed In *********/}

       <Tab.Container defaultActiveKey="tab1">
      <div className='setting-container container'>

        <div className='left-side-vertical-nav'>
          <Nav variant="pills" className="flex-column">
            <h4>Account Setting</h4>
            <Nav.Item>
              <Nav.Link eventKey="tab1">Profile Management </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="tab2">Security and Privacy Setting</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="tab3">NFT/Token Portfolio</Nav.Link>
            </Nav.Item>

            <h4 className='mt-3'>Application Setting</h4>

            <Nav.Item>
              <Nav.Link eventKey="tab4">Notification preferences</Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link eventKey="tab5">Language and regional settings</Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link eventKey="tab6">FAQs and troubleshooting 
              guides.</Nav.Link>
            </Nav.Item>


          </Nav>
        </div>
        <div className='tab-content1'>
          <Tab.Content>
            <Tab.Pane eventKey="tab1">

             <Tab1Content/>

            </Tab.Pane>
            <Tab.Pane eventKey="tab2">
             
             <Tab2Content/>

            </Tab.Pane>
            
           
            
            <Tab.Pane eventKey="tab3">
             
             <Tab3Content/>

            </Tab.Pane>


            <Tab.Pane eventKey="tab4">
             
             <Tab4Content/>

            </Tab.Pane>

            <Tab.Pane eventKey="tab5">
             
             <Tab5Content/>

            </Tab.Pane>


            <Tab.Pane eventKey="tab6">
             
             <Tab6Content/>

            </Tab.Pane>

            
            
          </Tab.Content>
        </div>


        

      </div>

      
    </Tab.Container>
    </div>
    </section>
  )
}

export default Setting