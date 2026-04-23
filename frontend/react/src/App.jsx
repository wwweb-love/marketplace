import './App.css'
import { Routes, Route } from "react-router"
import { Header, Footer, Authentication, Registration } from './components'
import { Main, Product, Basket, NotFound, Favourites, Orders } from './pages'

function App() {
  return (
    <div className='app'>
      {/* <Registration /> */}
      {/* <Authentication /> */}

      <Header className="header" />

      <div className="app-content">
        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/product/:id' element={<Product />} />
          <Route path='/basket' element={<Basket />} />
          {/* <Route path='/favourites' element={<Favourites />} /> */}
          <Route path='/orders' element={<Orders />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </div>

      <Footer />


    </div>
  )
}

export default App
