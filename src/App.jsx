
import { useState } from 'react'
import './App.css'

function App() {
  const [mode, setMode] = useState('login')

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [verificationCode, setVerificationCode] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)

  const [errors, setErrors] = useState({})

  // Password requirements
  const passwordRules = [
    { label: 'At least 8 characters', test: password.length >= 8 },
    { label: 'One uppercase letter', test: /[A-Z]/.test(password) },
    { label: 'One lowercase letter', test: /[a-z]/.test(password) },
    { label: 'One number', test: /[0-9]/.test(password) },
    { label: 'One special character', test: /[^A-Za-z0-9]/.test(password) }
  ]

  const passwordStrength = passwordRules.filter(rule => rule.test).length

  const switchMode = (newMode) => {
    setMode(newMode)
    setErrors({})
    setPassword('')
    setConfirmPassword('')
    setShowPassword(false)
    setShowConfirmPassword(false)
    setVerificationCode('')
  }

  // Validation
  const validateForm = () => {
    const newErrors = {}

    if (mode === 'signup' && fullName.trim().length < 3) {
      newErrors.fullName = 'Please enter your full name (at least 3 characters).'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (mode !== 'forgot' && mode !== 'verify') {
      if (mode === 'signup' && passwordStrength !== 5) {
        newErrors.password = 'Please meet all password requirements.'
      }

      if (mode === 'login' && password.length < 1) {
        newErrors.password = 'Please enter your password.'
      }

      if (mode === 'signup' && password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match.'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)

    setTimeout(() => {
      setLoading(false)

      if (mode === 'signup') {
        setMode('verify')
      } else if (mode === 'login') {
        setMode('success')
      } else if (mode === 'forgot') {
        setMode('success')
      } else if (mode === 'verify') {
        if (verificationCode.length !== 6) {
          setErrors({ verificationCode: 'Enter a valid 6-digit code.' })
          return
        }

        setMode('success')
      }
    }, 1200)
  }

  // Background particles
  const particles = Array.from({ length: 18 }, (_, i) => i)

  return (
    <main className="page-wrapper">

      {/* Animated background */}
      <div className="background-effects">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="glow glow-three"></div>
        <div className="grid-overlay"></div>

        <div className="particles">
          {particles.map((particle) => (
            <span
              key={particle}
              className="particle"
              style={{
                '--i': particle,
                left: `${(particle * 37) % 100}%`,
                animationDelay: `${particle * 0.7}s`,
                animationDuration: `${8 + (particle % 6)}s`
              }}
            ></span>
          ))}
        </div>
      </div>

      <div className="auth-container">

        {/* Brand */}
        <div className="brand-section">
          <div className="brand-logo">N</div>
          <span>VELTRIX</span>
        </div>

        <div className={`auth-card ${mode}-mode`} key={mode}>

          {/* Left panel */}
          <div className="card-left">

            <div className="left-content">

              <div className="status-badge">
                <span className="status-dot"></span>
                YOUR JOURNEY STARTS HERE
              </div>

              <h1>
                {mode === 'login' && <>Welcome <span>Back.</span></>}
                {mode === 'signup' && <>Join Our <span>Community.</span></>}
                {mode === 'forgot' && <>Reset Your <span>Password.</span></>}
                {mode === 'verify' && <>Verify Your <span>Email.</span></>}
                {mode === 'success' && <>You're <span>All Set.</span></>}
              </h1>

              <p>
                {mode === 'login' &&
                  'Your digital world is waiting. Sign in and continue your journey with us.'}

                {mode === 'signup' &&
                  'Create your account and discover a smarter, better digital experience.'}

                {mode === 'forgot' &&
                  'Forgot your password? No worries. We will help you get back into your account.'}

                {mode === 'verify' &&
                  'One last step! Verify your email address to complete your registration.'}

                {mode === 'success' &&
                  'Your request has been completed successfully. Welcome to your next digital experience.'}
              </p>

              <div className="feature-list">

                <div className="feature-item">
                  <span className="feature-icon">✦</span>
                  <div>
                    <h3>Secure Experience</h3>
                    <p>Your privacy matters to us.</p>
                  </div>
                </div>

                <div className="feature-item">
                  <span className="feature-icon">◈</span>
                  <div>
                    <h3>Smart Dashboard</h3>
                    <p>Everything in one place.</p>
                  </div>
                </div>

                <div className="feature-item">
                  <span className="feature-icon">✧</span>
                  <div>
                    <h3>Always Connected</h3>
                    <p>Access your world anywhere.</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="left-footer">
              © 2026 VELTRIX. ALL RIGHTS RESERVED.
            </div>

          </div>

          {/* Right panel */}
          <div className="card-right">

            {/* LOGIN AND SIGNUP */}
            {(mode === 'login' || mode === 'signup') && (
              <>
                <div className="form-header">

                  <div className="form-tabs">
                    <button
                      className={mode === 'login' ? 'tab active' : 'tab'}
                      onClick={() => switchMode('login')}
                      type="button"
                    >
                      Sign In
                    </button>

                    <button
                      className={mode === 'signup' ? 'tab active' : 'tab'}
                      onClick={() => switchMode('signup')}
                      type="button"
                    >
                      Sign Up
                    </button>
                  </div>

                  <div className="form-heading">
                    <h2>
                      {mode === 'login' ? 'Welcome back!' : 'Create account'}
                    </h2>

                    <p>
                      {mode === 'login'
                        ? 'Enter your details to access your account.'
                        : 'Fill in your details to get started.'}
                    </p>
                  </div>

                </div>

                <form onSubmit={handleSubmit} noValidate>

                  {mode === 'signup' && (
                    <div className="form-group animated-field">
                      <label>Full Name</label>

                      <div className="input-wrapper">
                        <span className="input-icon">♙</span>

                        <input
                          type="text"
                          placeholder="Enter your full name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                        />
                      </div>

                      {errors.fullName && (
                        <small className="error-message">{errors.fullName}</small>
                      )}
                    </div>
                  )}

                  <div className="form-group animated-field">
                    <label>Email Address</label>

                    <div className="input-wrapper">
                      <span className="input-icon">✉</span>

                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    {errors.email && (
                      <small className="error-message">{errors.email}</small>
                    )}
                  </div>

                  <div className="form-group animated-field">
                    <label>Password</label>

                    <div className="input-wrapper">
                      <span className="input-icon">♧</span>

                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />

                      <button
                        type="button"
                        className="eye-button"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? 'Hide' : 'Show'}
                      </button>
                    </div>

                    {errors.password && (
                      <small className="error-message">{errors.password}</small>
                    )}
                  </div>

                  {/* Password checklist */}
                  {mode === 'signup' && (
                    <div className="password-checklist">
                      <div className="strength-bars">
                        {[1, 2, 3, 4, 5].map((item) => (
                          <span
                            key={item}
                            className={passwordStrength >= item ? 'filled' : ''}
                          ></span>
                        ))}
                      </div>

                      <small>
                        Password strength: {
                          ['Very weak', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'][passwordStrength]
                        }
                      </small>

                      <div className="requirements-list">
                        {passwordRules.map((rule, index) => (
                          <div
                            key={index}
                            className={rule.test ? 'requirement passed' : 'requirement'}
                          >
                            <span>{rule.test ? '✓' : '○'}</span>
                            {rule.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Confirm password */}
                  {mode === 'signup' && (
                    <div className="form-group animated-field">
                      <label>Confirm Password</label>

                      <div className="input-wrapper">
                        <span className="input-icon">♧</span>

                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm your password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />

                        <button
                          type="button"
                          className="eye-button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? 'Hide' : 'Show'}
                        </button>
                      </div>

                      {errors.confirmPassword && (
                        <small className="error-message">
                          {errors.confirmPassword}
                        </small>
                      )}
                    </div>
                  )}

                  {/* Remember me and forgot password */}
                  {mode === 'login' && (
                    <div className="form-options">

                      <label className="remember-option">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        <span>Remember me</span>
                      </label>

                      <button
                        type="button"
                        className="forgot-button"
                        onClick={() => switchMode('forgot')}
                      >
                        Forgot password?
                      </button>

                    </div>
                  )}

                  <button
                    type="submit"
                    className="submit-button"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="loader"></span>
                    ) : (
                      <>
                        {mode === 'login' ? 'Sign In' : 'Create Account'}
                        <span>→</span>
                      </>
                    )}
                  </button>

                  <div className="divider">
                    <span></span>
                    <p>OR CONTINUE WITH</p>
                    <span></span>
                  </div>

                  <div className="social-buttons">
                    <button type="button" className="social-button">
                      <span>G</span> Google
                    </button>

                    <button type="button" className="social-button">
                      <span>●</span> Apple
                    </button>
                  </div>

                  <div className="bottom-text">
                    {mode === 'login'
                      ? "Don't have an account?"
                      : 'Already have an account?'}

                    <button
                      type="button"
                      onClick={() =>
                        switchMode(mode === 'login' ? 'signup' : 'login')
                      }
                    >
                      {mode === 'login' ? 'Create account' : 'Sign in'}
                    </button>
                  </div>

                </form>
              </>
            )}

            {/* FORGOT PASSWORD */}
            {mode === 'forgot' && (
              <div className="special-screen">
                <div className="screen-icon">🔐</div>

                <div className="form-heading">
                  <h2>Forgot Password?</h2>
                  <p>Enter your registered email address to continue.</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label>Email Address</label>

                    <div className="input-wrapper">
                      <span className="input-icon">✉</span>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    {errors.email && (
                      <small className="error-message">{errors.email}</small>
                    )}
                  </div>

                  <button className="submit-button" disabled={loading}>
                    {loading ? <span className="loader"></span> : 'Send Reset Link →'}
                  </button>
                </form>

                <button
                  className="back-button"
                  type="button"
                  onClick={() => switchMode('login')}
                >
                  ← Back to Sign In
                </button>
              </div>
            )}

            {/* EMAIL VERIFICATION */}
            {mode === 'verify' && (
              <div className="special-screen">
                <div className="screen-icon">✉️</div>

                <div className="form-heading">
                  <h2>Verify Your Email</h2>
                  <p>
                    Enter the 6-digit verification code sent to your email.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label>Verification Code</label>

                    <div className="input-wrapper">
                      <span className="input-icon">#</span>

                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="Enter 6-digit code"
                        value={verificationCode}
                        onChange={(e) => {
                          setVerificationCode(e.target.value.replace(/\D/g, ''))
                          setErrors({})
                        }}
                      />
                    </div>

                    {errors.verificationCode && (
                      <small className="error-message">
                        {errors.verificationCode}
                      </small>
                    )}
                  </div>

                  <button className="submit-button" disabled={loading}>
                    {loading ? <span className="loader"></span> : 'Verify Email →'}
                  </button>
                </form>

                <button
                  className="back-button"
                  type="button"
                  onClick={() => switchMode('signup')}
                >
                  ← Back to Sign Up
                </button>
              </div>
            )}

            {/* SUCCESS SCREEN */}
            {mode === 'success' && (
              <div className="special-screen success-screen">
                <div className="success-icon">
                  <span>✓</span>
                </div>

                <div className="form-heading">
                  <h2>Congratulations!</h2>
                  <p>
                    Your demo request has been completed successfully.
                    Welcome to VELTRIX!
                  </p>
                </div>

                <button
                  type="button"
                  className="submit-button"
                  onClick={() => switchMode('login')}
                >
                  Back to Login →
                </button>
              </div>
            )}

          </div>
        </div>

        <div className="page-bottom">
          <span>POWERED BY VELTRIX</span>
          <span>DESIGNED FOR THE FUTURE ✦</span>
        </div>

      </div>
    </main>
  )
}

export default App
