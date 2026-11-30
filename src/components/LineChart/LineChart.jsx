// Импорт React и хуков
import React, { useEffect, useState } from 'react'
// Библиотека для отрисовки графиков
import Chart from 'react-google-charts'

// Компонент линейного графика исторических цен
const LineChart = ({historicalData}) => {

// Начальное состояние: заголовки столбцов для графика
const[data, setData] = useState([["Date", "Prices"]])

// При получении исторических данных преобразуем их в формат для графика
useEffect(() => {
    // Создаём копию с заголовками
    let dataCopy = [["Date", "Prices"]];
    // Если есть данные о ценах — преобразуем timestamps в даты
    if (historicalData.prices){
        historicalData.prices.map((item) => {
            // Форматируем timestamp в дату и добавляем цену
            dataCopy.push([`${new Date(item[0]).toLocaleDateString().slice(0, -5)}`, item[1]])
        })
        setData(dataCopy);
    } 
},[historicalData])
  
    return (
        // Отрисовка линейного графика
        <Chart
            chartType='LineChart'
            data={(data)}
            height="100%"
            legendToggle
        />
  )
}

export default LineChart
