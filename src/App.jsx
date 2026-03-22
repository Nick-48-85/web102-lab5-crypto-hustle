import { useEffect, useState } from 'react'
import './App.css'
import CoinInfo from './components/CoinInfo'
import SideNav from './components/SideNav'

const API_KEY = import.meta.env.VITE_APP_API_KEY
console.log('Key:', API_KEY)

function App() {
  const [list, setList] = useState([])
  const [filteredResults, setFilteredResults] = useState([])
  const [searchInput, setSearchInput] = useState('')

  useEffect(() => {
    const fetchAllCoinData = async () => {
      const res = await fetch(
        `https://min-api.cryptocompare.com/data/top/totalvolfull?limit=50&tsym=USD`,
        { headers: { Authorization: `Apikey ${API_KEY}` } }
      )
      const data = await res.json()
      setList(Array.isArray(data.Data) ? data.Data : [])
    }
    fetchAllCoinData().catch(console.error)
  }, [])

  const searchItems = (searchValue) => {
    setSearchInput(searchValue)
    if (searchValue !== '') {
      const filteredData = list.filter((item) =>
        Object.values(item.CoinInfo)
          .join('')
          .toLowerCase()
          .includes(searchValue.toLowerCase())
      )
      setFilteredResults(filteredData)
    } else {
      setFilteredResults(list)
    }
  }

  return (
    <div className="app-container">
      <SideNav />
      <div className="whole-page">
        <h1>My Crypto List</h1>
        <p className="author">Nicholas Campos — Z23649409</p>
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => searchItems(e.target.value)}
        />
        <ul>
          {searchInput.length > 0
            ? filteredResults
                .filter(
                  (item) =>
                    item.CoinInfo.Algorithm !== 'N/A' &&
                    item.CoinInfo.ProofType !== 'N/A'
                )
                .map((item) => (
                  <CoinInfo
                    key={item.CoinInfo.Name}
                    image={item.CoinInfo.ImageUrl}
                    name={item.CoinInfo.FullName}
                    symbol={item.CoinInfo.Name}
                  />
                ))
            : list
                .filter(
                (item) =>
                  item.CoinInfo.Algorithm !== 'N/A' &&
                  item.CoinInfo.ProofType !== 'N/A'
                )
                .map((item) => (
                  <CoinInfo
                    key={item.CoinInfo.Name}
                    image={item.CoinInfo.ImageUrl}
                    name={item.CoinInfo.FullName}
                    symbol={item.CoinInfo.Name}
                  />
                ))}
        </ul>
      </div>
    </div>
  )
}

export default App
