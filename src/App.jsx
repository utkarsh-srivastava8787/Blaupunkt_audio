
import Body from './Pages/Body'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Bottom from './Snippets/Bottom'
import Header from './components/Header'
import './App.css'
import Discover from './Pages/Discover'
import Menu from './Pages/Menu'
import Switch_devices from './Pages/Switch_devices'
import Account from './Pages/Account'
import ThemeSignInPage from './components/ThemeSignInPage'
import GoToMy_Device from './components/GoToMy_Device'


function App() {


  return (
    <>
      <Router>
        <div
          className="container! max-w-2xl! m-auto"
          style={{
            maxHeight: "calc(100vh - 0px)",
            overflow: "auto",
            paddingBottom: "100px",
          }}
        >
          <Header />
          <Routes>
            <Route path="/" element={<Body />} />
            <Route path="/explore" element={<Discover />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/switch" element={<Switch_devices />} />
            <Route path="/account" element={<Account/>} />
            <Route path="/signIn" element={<ThemeSignInPage/>} />
                <Route path="/myDevice" element={ <GoToMy_Device/>} />
           


          </Routes>
        </div>

        {/* Fixed bottom bar */}
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            zIndex: 1000,
          }}
        >
          <Bottom />
        </div>
      </Router>

    </>
  )
}

export default App
