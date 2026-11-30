import { NavLink, Routes, Route } from 'react-router-dom'
import Fooldal from './pages/Fooldal'
import './App.css'

function App() {

  return (
    <>
      <div className='app-wrapper'>
          <header>
            <NavLink to="/" className="brand-logo">LoL Champions</NavLink>
            <nav className='nav-Links'>
                <NavLink to="/" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>Föoldal</NavLink>
            </nav>
          </header>


          <main className='main-content'>
              <Routes>
                  <Route path='/' element={<Fooldal/>}/>
              </Routes>
          </main>
      </div>
    </>
  )
}

export default App
