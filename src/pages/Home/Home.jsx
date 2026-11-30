// Импорт React, хуков и контекста
import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
// Глобальный контекст с данными о монетах и валюте
import {CoinContext} from '../../context/CoinContext'
// Link для навигации на страницу монеты
import {Link} from 'react-router-dom'

// Главная страница — таблица криптовалют и поиск
const Home = () => {
// Получаем все монеты и текущую валюту из контекста
const {allCoin, currency} = useContext(CoinContext);
// Состояние для отображения монет (по умолчанию — все)
const [displayCoin, setDisplayCoin] = useState([]);
// Состояние для поля поиска
const [input, setInput] = useState('');

// Обработчик ввода в поле поиска — обновляет состояние input
const inputHandler = (event) => {
  setInput(event.target.value)
  // Если поле пустое — показываем все монеты
  if(event.target.value === ""){
    setDisplayCoin(allCoin);
  }
}

// Обработчик поиска — фильтрует монеты по названию
const searchHandler = async (event) => {
  event.preventDefault();
  // Фильтруем монеты по введённому тексту (без учёта регистра)
  const coins = await allCoin.filter((item) => {
    return item.name.toLowerCase().includes(input.toLowerCase())
  })
  setDisplayCoin(coins);
}

// При изменении всех монет — обновляем отображаемый список
useEffect(() => {
    setDisplayCoin(allCoin);
},[allCoin])

  return (
    <div className='home'>
      {/* Герой-секция: заголовок и форма поиска */}
      <div className="hero">
        <h1>Largest <br/> Crypto Marketplace</h1>
        <p>Welcome to the world's largest cryptocurrency marketplace. Sign up to explore more about cryptos.</p>
        <form onSubmit={searchHandler}>
          {/* Поле поиска с подсказками из datalist */}
          <input onChange={inputHandler} list='coinlist' value={input} type="text" placeholder='Search crypto...' required/>
          {/* Подсказки названий монет */}
          <datalist id='coinlist'>
            {allCoin.map((item, index) =>(<option key={index} value={item.name}/>))}
          </datalist>
          <button type='submit'>Search</button>
        </form>
      </div>
      {/* Таблица криптовалют */}
      <div className="crypto-table">
        {/* Заголовок таблицы: 5 столбцов */}
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{textAlign:"center"}}>24H Change</p>
          <p className='market-cap'>Market Cap</p>
        </div>
        {/* Строки таблицы — первые 10 монет, каждая — ссылка на страницу монеты */}
        {
          displayCoin.slice(0, 10).map((item, index) => (
            <Link to={`/coin/${item.id}`} className="table-layout" key={index}>
              <p>{item.market_cap_rank}</p>
              <div className="">
                <img src={item.image} alt="" />
                <p>{item.name + " - " + item.symbol}</p>
                </div>
                <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
                <p className={item.price_change_percentage_24h>0?"green":"red"}>
                  {Math.floor(item.price_change_percentage_24h * 100)/100}
                </p>
                <p className='market-cap'>{currency.symbol} {item.market_cap.toLocaleString()}</p>
            </Link>
          ))
        }
      </div>
    </div>
  )
}

export default Home
