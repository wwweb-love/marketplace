import './App.css'
import { Routes, Route } from "react-router"
import { Header, Footer } from './components'
import { Main, Product, Basket, Authentication, Registration, NotFound, Favourites, Orders } from './pages'

function App() {
  return (
    <div className='app'>
      <Header className="header" />

      <div className="app-content">
        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/product/:id' element={<Product />} />
          <Route path='/basket' element={<Basket />} />
          <Route path='/favourites' element={<Favourites />} />
          <Route path='/orders' element={<Orders />} />
          <Route path='/login' element={<Authentication />} />
          <Route path='/registration' element={<Registration />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App
