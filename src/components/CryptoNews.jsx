import { useEffect, useState } from 'react'

const API_KEY = import.meta.env.VITE_APP_API_KEY

function CryptoNews() {
  const [newsList, setNewsList] = useState([])

  useEffect(() => {
    const fetchNews = async () => {
      const res = await fetch(
        `https://min-api.cryptocompare.com/data/v2/news/?lang=EN`,
        { headers: { Authorization: `Apikey ${API_KEY}` } }
      )
      const data = await res.json()
      setNewsList(Array.isArray(data.Data) ? data.Data : [])
    }
    fetchNews().catch(console.error)
  }, [])

  return (
    <div className="news-container">
      <h3 className="news-title">Crypto News</h3>
      <ul className="news-list">
        {newsList.map((article) => (
          <li key={article.id} className="news-item">
            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
              className="news-link"
            >
              {article.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CryptoNews
