// Импорт хуков React
import { createContext, useEffect, useState } from "react";

// Создание контекста для передачи данных о криптовалютах
export const CoinContext = createContext()

// Провайдер контекста — оборачивает приложение и предоставляет данные
const CoinContextProvider = (props) => {
    // Все монеты с главной страницы
    const [allCoin, setAllCoin] = useState([]);
    // Текущая валюта отображения (название и символ)
    const [currency, setCurrency] = useState({
        name: "usd",
        symbol: "$"
    })

    // Загрузка списка всех монет через CoinGecko API
    const fetchAllCoin = async () => {
        const options = {
            method: 'GET',
            headers: { 
                accept: 'application/json', 
                'x-cg-demo-api-key': 'CG-yXpBRBEUtfGnzJn2YLuCbTiq' 
            }
        };

        // Запрос к API с учётом выбранной валюты
        fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`, options)
            .then(response => response.json())
            .then(response => setAllCoin(response))
            .catch(err => console.error(err));
    }

    // При загрузке или смене валюты — перезагружаем данные
    useEffect(() =>{
        fetchAllCoin();
    },[currency])
    
    // Значения контекста, доступные всем компонентам
    const contentValue = {
        allCoin, currency, setCurrency
    }
    
    return (
        // Provider передаёт данные всем дочерним компонентам
        <CoinContext.Provider value={contentValue}>
            {props.children}
        </CoinContext.Provider>
    )
}

export default CoinContextProvider;
