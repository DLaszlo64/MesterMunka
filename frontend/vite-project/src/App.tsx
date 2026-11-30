import { NavLink, Routes, Route } from 'react-router-dom'
import Fooldal from './pages/Fooldal'
import Games from './pages/Games'
import Versenyek from './pages/Versenyek'
import Teams from './pages/Teams'
import './App.css'

function App() {

  return (
    <>
      <div className='app-wrapper'>
          <header>
            <NavLink to="/" className="brand-logo">LoL Champions</NavLink>
            <nav className='nav-Links'>
                <NavLink to="/" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>Föoldal</NavLink>
                <NavLink to="/Teams" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>Teams</NavLink>
                <NavLink to="/Versenyek" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>Versenyek</NavLink>
                <NavLink to="/Games" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>Games</NavLink>
            </nav>
          </header>


          <main className='main-content'>
              <Routes>
                  <Route path='/' element={<Fooldal/>}/>
                  <Route path='/Teams' element={<Teams/>}/>
                  <Route path='/Versenyek' element={<Versenyek/>}/>
                  <Route path='/Games' element={<Games/>}/>
              </Routes>
          </main>
      </div>
    </>
  )
}

export default App
