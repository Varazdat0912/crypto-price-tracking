// Импорт React, хуков и навигации
import React, { useContext, useEffect, useState } from 'react'
import './Coin.css'
// useParams для получения coinId из URL
import { useParams } from 'react-router-dom'
// Контекст для получения текущей валюты
import { CoinContext } from '../../context/CoinContext';
// Компонент графика
import LineChart from '../../components/LineChart/LineChart';

// Страница отдельной криптовалюты
const Coin = () => {
  // Получаем ID монеты из URL-параметра
  const {coinId} = useParams();
  // Состояние для данных о монете
  const [coinData, setCoinData] = useState();
  // Состояние для исторических данных (цены)
  const [historicalData, setHistoricalData] = useState();
  // Текущая валюта из контекста
  const {currency} = useContext(CoinContext)

  // Загрузка основных данных о монете
  const fetchCoinData = async () => {
    const options = {
      method: 'GET',
        headers: { 
          accept: 'application/json', 
          'x-cg-demo-api-key': 'CG-yXpBRBEUtfGnzJn2YLuCbTiq'
        }
      };

      // Запрос к CoinGecko API для получения информации о монете
      fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`, options)
        .then(response => response.json())
        .then(response => setCoinData(response))
        .catch(err => console.error(err));
  }

  // Загрузка исторических данных для графика (10 дней)
  const fetchHistoricalData = async () => {
    const options = {
      method: 'GET',
        headers: { 
          accept: 'application/json', 
          'x-cg-demo-api-key': 'CG-yXpBRBEUtfGnzJn2YLuCbTiq'
        }
      };

      // Запрос к API для получения исторических цен
      fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`, options)
        .then(response => response.json())
        .then(response => setHistoricalData(response))
        .catch(err => console.error(err));
  }

  // При загрузке страницы или смене валюты — загружаем данные
  useEffect(() => {
    fetchCoinData();
    fetchHistoricalData();
  },[currency])

  // Если данные загружены — показываем информацию о монете
if(coinData && historicalData){
   return (
    <div className='coin'>
      {/* Название и логотип монеты */}
      <div className="coin-name">
        <img src={coinData.image.large} alt="" />
        <p><b>{coinData.name} ({coinData.symbol.toUpperCase()})</b></p>
      </div>
      {/* График исторических цен */}
      <div className="coin-chart">
        <LineChart historicalData={historicalData}/>
      </div>
      {/* Информация о монете: ранг, цена, капитализация, минимум/максимум за 24ч */}
      <div className="coin-info">
        <ul>
          <li>Crypto Market Rank</li>
          <li>{coinData.market_cap_rank}</li>
        </ul>
        <ul>
          <li>Current Price</li>
          <li>{currency.symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>Market cap</li>
          <li>{currency.symbol} {coinData.market_data.market_cap[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24 Hour high</li>
          <li>{currency.symbol} {coinData.market_data.high_24h[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24 Hour low</li>
          <li>{currency.symbol} {coinData.market_data.low_24h[currency.name].toLocaleString()}</li>
        </ul>
      </div>
    </div>
  )
} else {
  // Пока данные загружаются — показываем спиннер
   return (
    <div className='spinner'>
      <div className="spin"></div>
    </div>
  )  
} 
}

export default Coin
