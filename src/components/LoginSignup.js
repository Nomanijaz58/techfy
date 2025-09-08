import React, { useState } from 'react';
import './LoginSignup.css';

const LoginSignup = () => {
  const [email, setEmail] = useState('Helloabc@gmail.com');
  const [password, setPassword] = useState('');
  const [isSignupMode, setIsSignupMode] = useState(false);
  
  // Signup form state
  const [signupData, setSignupData] = useState({
    name: 'Ali',
    email: 'Ali@gmail.com',
    password: ''
  });

  const handleSignIn = (e) => {
    e.preventDefault();
    console.log('Sign in:', { email, password });
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log('Sign up:', signupData);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
  };

  const toggleMode = () => {
    setIsSignupMode(!isSignupMode);
  };

  return (
    <div className={`login-signup-container ${isSignupMode ? 'signup-mode' : 'login-mode'}`}>
      {!isSignupMode ? (
        // Login Mode
        <>
          {/* Sign In Section */}
          <div className="signin-section">
            <h1 className="signin-title">Sign in</h1>
            
            {/* Social Login Buttons */}
            <div className="social-buttons">
              <button 
                className="social-btn facebook-btn"
                onClick={() => handleSocialLogin('Facebook')}
              >
                f
              </button>
              <button 
                className="social-btn google-btn"
                onClick={() => handleSocialLogin('Google')}
              >
                G+
              </button>
              <button 
                className="social-btn linkedin-btn"
                onClick={() => handleSocialLogin('LinkedIn')}
              >
                in
              </button>
            </div>

            <div className="divider">
              <span>or use your account</span>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSignIn} className="login-form">
              <div className="input-group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="Email"
                />
              </div>
              
              <div className="input-group">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="Password"
                />
              </div>

              <a href="#" className="forgot-password">Forgot your password?</a>

              <button type="submit" className="signin-btn">
                SIGN IN
              </button>
            </form>
          </div>

          {/* Sign Up Section */}
          <div className="signup-section">
            <h1 className="signup-title">Hello, Friend!</h1>
            <p className="signup-description">
              Enter your personal details and start journey with us
            </p>
            <button className="signup-btn" onClick={toggleMode}>
              SIGN UP
            </button>
          </div>
        </>
      ) : (
        // Signup Mode
        <>
          {/* Welcome Section (Left - Coral Red) */}
          <div className="welcome-section">
            <h1 className="welcome-title">Welcome Back!</h1>
            <p className="welcome-description">
              To keep connected with us please login with your personal info
            </p>
            <button className="welcome-btn" onClick={toggleMode}>
              SIGN IN
            </button>
          </div>

          {/* Create Account Section (Right - White) */}
          <div className="create-account-section">
            <h1 className="create-title">Create Account</h1>
            
            {/* Social Login Buttons */}
            <div className="social-buttons">
              <button 
                className="social-btn facebook-btn"
                onClick={() => handleSocialLogin('Facebook')}
              >
                f
              </button>
              <button 
                className="social-btn google-btn"
                onClick={() => handleSocialLogin('Google')}
              >
                G+
              </button>
              <button 
                className="social-btn linkedin-btn"
                onClick={() => handleSocialLogin('LinkedIn')}
              >
                in
              </button>
            </div>

            <div className="divider">
              <span>or use your email for registration</span>
            </div>

            {/* Signup Form */}
            <form onSubmit={handleSignUp} className="signup-form">
              <div className="input-group">
                <input
                  type="text"
                  value={signupData.name}
                  onChange={(e) => setSignupData({...signupData, name: e.target.value})}
                  className="form-input"
                  placeholder="Name"
                />
              </div>
              
              <div className="input-group">
                <input
                  type="email"
                  value={signupData.email}
                  onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                  className="form-input"
                  placeholder="Email"
                />
              </div>
              
              <div className="input-group">
                <input
                  type="password"
                  value={signupData.password}
                  onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                  className="form-input"
                  placeholder="Password"
                />
              </div>

              <button type="submit" className="create-btn">
                SIGN UP
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default LoginSignup;
