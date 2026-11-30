// Импорт React и хуков (useContext, useEffect, useState)
import React, { useContext, useEffect, useState } from 'react'
// Стили для компонента навигации
import './Navbar.css'
// Импорты изображений — логотип и иконка-стрелка
import logo from '../../assets/logo.png'
import arrow_icon from '../../assets/arrow_icon.png'
// Контекст для глобального состояния (валюта)
import { CoinContext } from '../../context/CoinContext'
// Link для навигации без перезагрузки страницы
import { Link } from 'react-router-dom'

// Компонент навигационной панели
const Navbar = () => {
    // Получаем функцию смены валюты из глобального контекста
    const {setCurrency} = useContext(CoinContext)

    // Обработчик смены валюты в выпадающем списке
    const currencyHandler = (event) => {
        switch (event.target.value){
            case "usd": {
                setCurrency({name: "usd", symbol: "$"})
                break;
            }
            case "eur": {
                setCurrency({name: "eur", symbol: "€"})
                break;
            }
            case "rub": {
                setCurrency({name: "rub", symbol: "₽"})
                break;
            }
            default: {
                setCurrency({name: "usd", symbol: "$"})
                break;
            }
        }
    }
    
    return (
    <div className='navbar'>
        {/* Логотип — ссылка на главную страницу */}
        <Link to={'/'}><img src={logo} alt="" className='logo'/></Link>
        {/* Навигационное меню */}
        <ul>
            <Link to={'/'}><li>Home</li></Link>
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>
        {/* Правая часть: выбор валюты и кнопка регистрации */}
        <div className="nav-right">
            <select onChange={currencyHandler}>
                <option value="usd">USD</option>
                <option value="eur">EUR</option>
                <option value="rub">RUB</option>
            </select>
            <button>Sign up <img src={arrow_icon} alt="" /> </button>
        </div>
    </div>
  )
}

export default Navbar
