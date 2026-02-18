import { useState } from 'react'
import './App.css'

function App() {
  const [isOpenLogin, setIsOpenLogin] = useState(false)
  const [isOpenRegister, setIsOpenRegister] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = () => {
    setIsOpenLogin(false)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  return (
    <>
      {/* Show only when NOT logged in */}
      {!isLoggedIn && (
        <>
          <button onClick={() => setIsOpenLogin(true)}>
            open Login Part
          </button>

          <button onClick={() => setIsOpenRegister(true)}>
            open Registration Part
          </button>
        </>
      )}

      {/* Login Modal */}
      {isOpenLogin && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="username" /><br />
            <input type="password" placeholder="password" />

            <div className="actions">
              <button onClick={() => setIsOpenLogin(false)}>Cancel</button>
              <button onClick={handleLogin}>Login</button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {isOpenRegister && (
        <div className="overlay">
          <div className="modal">
            <h2>Registration</h2>
            <input type="text" placeholder="username" /><br />
            <input type="password" placeholder="password" /><br />
            <input type="password" placeholder="Re-password" />

            <div className="actions">
              <button onClick={() => setIsOpenRegister(false)}>Cancel</button>
              <button>Register</button>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard */}
      {isLoggedIn && (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
          <h1>Welcome to Dashboard 🎉</h1>
          <p>You are successfully logged in.</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </>
  )
}

export default App