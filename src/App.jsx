
import {createBrowserRouter, RouterProvider, Outlet} from "react-router-dom";
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './Pages/Home/Home';
import Nft from "./Pages/Nft/Nft";
import NftPage from "./Pages/NFT-Page/NftPage";
import PlayerDetail from "./Pages/Player-Detail/PlayerDetail";
import Error from "./Pages/Error/Error";
import Token from "./Pages/TokenPage/Token";
// import { useState } from "react";
// import { FaArrowCircleUp } from "react-icons/fa";
import AI from "./Pages/AI/AI";
import KonnectPage from "./Pages/Konnect-Page/KonnectPage";
import TeamPge from "./Pages/Team-Page/TeamPge";
import RewardPage from "./Pages/Reward-Page/RewardPage";
import Tour from "./Pages/Tour/Tour";
import Setting from "./Pages/Settings/Setting";
import Checkout from "./Pages/Checkout/Checkout";
import Success from "./Pages/Checkout/Success";
import Cancel from "./Pages/Checkout/Cancel";
import SuccessSubscript from "./components/OfferCard/successSubscript";
import CancelSubscript from "./components/OfferCard/cancelSubscript";
import TokenBuy from "./Pages/Token-Buy/TokenBuy";
import TokenPurchase from "./Pages/Token-Purchase/TokenPurchase";
import Login from "./Pages/Login/Login";
import Sigin from "./Pages/Sigin/Sigin";



function App() {
  // const [visible, setVisible] = useState(false);

  // const toggleVisible = () => {
  //     const scrolled = document.documentElement.scrollTop;
  //     if (scrolled > 300) {
  //         setVisible(true);
  //     } else if (scrolled <= 300) {
  //         setVisible(false);
  //     }
  // };

  // const scrollToTop = () => {
  //     window.scrollTo({
  //         top: 0,
  //         behavior: "smooth"  
  //     });
  // };
  // window.addEventListener("scroll", toggleVisible);

  const Layout = ()=>{
    return(
      <div className="main">
        <Navbar/>
        <div className="container1">
           <Outlet/>
           {/* <button className="scroll-btn" style={{ display: visible ? "inline" : "none" }}>
            <FaArrowCircleUp
                onClick={scrollToTop}
                
            />
        </button> */}
        </div>
        <Footer/>
      </div>
    )
  }


  

  const router = createBrowserRouter([
    {
      path : '/',
      element : <Layout/>,
      errorElement:<Error/>,
      children:[
      {
        path:'/',
        element:<Home/>
      }, 
      {
        path:'/nft',
        element:<Nft/>
      },
      {
        path:'/nftpage',
        element:<NftPage/>
      },
      {
        path:'/playerdetail',
        element:<PlayerDetail/>
      },

      {
        path:'/token',
        element:<Token/>
      },

      {
        path:'/ai',
        element:<AI/>
      },

      {
        path:'/konnect',
        element:<KonnectPage/>
      },

      {
        path:'/team',
        element:<TeamPge/>
      },
      {
        path:'/reward',
        element:<RewardPage/>
      },
      {
        path:'/tour',
        element:<Tour/>
      },
      {
        path:'/settings',
        element:<Setting/>
      },
      {
        path:'/checkout',
        element:<Checkout/>
      },

      {
        path:'/success',
        element:<Success/>
      },
      {
        path:'/cancel',
        element:<Cancel/>
      },
      {
        path:'/successSubscript',
        element:<SuccessSubscript/>
      },
      {
        path:'/cancelSubscript',
        element:<CancelSubscript/>
      },
      {
        path:'/token-buy',
        element:<TokenBuy/>
      },
      {
        path:'/token-purchase',
        element:<TokenPurchase/>
      },
      ],
      
    },
    {
      path:'/login',
      element:<Login/>
    },
    {
      path:'/sigin',
      element:<Sigin/>
    }
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
