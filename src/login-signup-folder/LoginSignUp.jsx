import React from 'react'
import './LoginSignUp.css'
import { FaUser } from 'react-icons/fa';
import { FaLock } from 'react-icons/fa';
const LoginSignUp = () => {

  return(
    <div className='wrapper'>
      <form action="">
        <h1>Login</h1>
        <div className= "input-box">
          <input type="text" placeholder='Username' required />
          <FaUser />
        </div>

        <div className= "input-box">
          <input type="password" placeholder='Password' required />
          <FaLock />
        </div>

        <div className="remember-forgot">
          <label><input type ="checkbox" />Remember me</label>
          <a href="Forgot password?">Forgot password?</a>
        </div>

        <button type="submit">Login</button>

        <div className="register-link">
          <p>Don't have an account? <a href="register">Register</a></p>
        </div>
      </form>
    </div>
  );

};

export default LoginSignUp