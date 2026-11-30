// Импорт React и метода рендеринга
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Глобальные стили
import './index.css'
// Корневой компонент
import App from './App.jsx'
// Роутер для навигации без перезагрузки
import {BrowserRouter} from 'react-router-dom'
// Провайдер контекста с данными о криптовалютах
import CoinContextProvider from './context/CoinContext.jsx'

// Монтирование React-приложения в элемент #root
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter с basename для развёртывания в подкаталоге */}
    <BrowserRouter basename="/crypto-price-tracking/">
      {/* CoinContextProvider делает данные доступными всем компонентам */}
      <CoinContextProvider>
        <App />
      </CoinContextProvider> 
    </BrowserRouter> 
  </StrictMode>,
)
