import {Component} from 'react'
import { withRouter } from 'react-router-dom'

import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
   state={name:'',email:'',password:''}

   onChangeName = event =>{
       this.setState({name:event.target.value})
   }

   onChangeEmail = event =>{
      this.setState({email:event.target.value})
   }

   onChangePassword = event =>{
    this.setState({password:event.target.value})
   }

   onSubmitSuccess = jwtToken =>{
     Cookies.set("jwt_token",jwtToken,{expires:30})
     const {history} = this.props 
     history.replace("/")
   }

   onSubmitFailure = () =>{
    console.log("failure")
     const {history} = this.props 
     history.replace("/")
   }

  submitForm = async event => {
  event.preventDefault()

  const {email, password} = this.state
  const url = "http://localhost:5000/api/auth/login"

  const userDetails = { email, password }

  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userDetails),
  }

  const response = await fetch(url, options)
  const data = await response.json()

  if (response.ok) {
    this.onSubmitSuccess(data.token)
  } else {
    console.log(data.message)
  }
}


   render(){
    const {name,password,email} = this.state
    return(
        <div className="login-element">
            <form className="form-style" onSubmit={this.submitForm}>
                <div className="form-container">
                    <label htmlFor="name" className="label-element">Name</label>
                    <input id="name" type="text" value={name} onChange={this.onChangeName} className="input-element" />
                </div>
                <div className="form-container">
                    <label htmlFor="password" className="label-element">Password</label>
                    <input id="password" type="password" value={password} onChange={this.onChangePassword} className="input-element" />
                </div>
                <div className="form-container">
                    <label htmlFor="email" className="label-element">Email</label>
                    <input id="email" type="text" value={email} onChange={this.onChangeEmail} className="input-element" />
                </div>
                <button type="submit" className="button">Submit</button>
            </form>
        </div>
    )
   }

}

export default withRouter(Login)
