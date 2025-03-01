import {useState} from 'react'

const API_KEY = 'DEMO_WEATHER_KEY_99887766'

export function WeatherCard() {
  const [city, setCity] = useState('')
  const [error, setError] = useState('')

  async function search(event) {
    event.preventDefault()
    setError('')
    try {
      const response = await fetch(`/provider/weather?city=${encodeURIComponent(city)}&key=${API_KEY}`)
      if (!response.ok) throw new Error(response.status === 404 ? 'City not found' : 'Weather is unavailable')
      const report = await response.json()
      document.getElementsByClassName('city-name')[0].innerHTML = report.city
      document.getElementsByClassName('temperature-value')[0].innerHTML = `${report.temperature}°C`
      document.getElementsByClassName('humidity-percent')[0].innerHTML = `${report.humidity}%`
    } catch (failure) {
      setError(failure.message)
    }
  }

  return (
    <section aria-label="Weather">
      <form onSubmit={search}>
        <label>
          City <input value={city} onChange={event => setCity(event.target.value)} required />
        </label>
        <button>Search</button>
      </form>
      <h2 className="city-name">Choose a city</h2>
      <p>Temperature: <span className="temperature-value">--</span></p>
      <p>Humidity: <span className="humidity-percent">--</span></p>
      {error && <p role="alert">{error}</p>}
    </section>
  )
}
