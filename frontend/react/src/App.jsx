import './App.css'
import { Routes, Route } from "react-router"
import { Header, Footer } from './components'
import { Main, Product, Basket, Authentication, Registration, NotFound } from './pages'

function App() {
  return (
    <div className='app'>
      <Header/>

      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/product/:id' element={<Product />} />
        <Route path='/basket' element={<Basket />} />
        <Route path='/login' element={<Authentication />} />
        <Route path='/registration' element={<Registration />} />
        <Route path='*' element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
