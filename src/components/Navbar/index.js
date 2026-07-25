import Cookies from 'js-cookie' 
import { withRouter,Link } from 'react-router-dom'
import './index.css'

const Navbar =props=>{
     const logoutBtn = ()=>{
       Cookies.remove("jwt_token")
       const {history} = props 
       history.replace("/login")
    }

    return(
   <div className="nav-container-11">
      <img src="/mernflixLogo.png" alt="mernFlixLogo" className="mernflix-logo" />
      <div className="nav-additional-info">
        <p className="el"><Link to="/">Home</Link></p>
        <p className="el"><Link to="/new-movies">New Movies</Link></p>
        <p className="el">Profile</p>
         <button className="button1" onClick={logoutBtn}>Logout</button>
      </div>
   </div>
    )
}


export default withRouter(Navbar)