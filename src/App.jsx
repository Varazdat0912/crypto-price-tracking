// Импорт React
import React from 'react'
// Компоненты приложения
import Navbar from './components/Navbar/Navbar'
// Роутер для навигации между страницами
import {Routes, Route} from 'react-router-dom'
// Страницы
import Home from './pages/Home/Home'
import Coin from './pages/Coin/Coin'
import Footer from './components/Footer/Footer'

// Корневой компонент приложения
const App = () => {
  return (
    <div className='app'>
      {/* Навигационная панель — отображается на всех страницах */}
      <Navbar/>
      {/* Маршруты: "/" — главная, "/coin/:coinId" — страница монеты */}
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/coin/:coinId" element={<Coin/>}/>
      </Routes>
      {/* Подвал — отображается на всех страницах */}
      <Footer/>
    </div>
  )
}

export default App
