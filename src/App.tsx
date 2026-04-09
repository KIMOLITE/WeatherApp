import React, { useState } from "react"
import Search from './components/Search'
import WeatherContainer from './components/weather-components/WeatherContainer'
import { weatherBackgrounds } from "./constants"

function App() {
  const [response, setResponse] = useState<any>({})
  const [searchInput, setSearchInput] = useState("")
  const [error, setError] = useState("")
  const [background, setBackground] = useState(weatherBackgrounds.default)
  const [population, setPopulation] = useState<number | null>(null)

  async function getWeather() {
    if (!searchInput.trim()) {
      setError("Please enter a city name.")
      return
    }
    try {
      setError("")

      const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${searchInput}&appid=50f30cd54b350336193614cf1a836202&units=metric`
      const weatherRes = await fetch(weatherURL)
      if (!weatherRes.ok) throw new Error("City not found")
      const weatherData = await weatherRes.json()
      setResponse(weatherData)

      const condition = weatherData.weather[0].main.toLowerCase()
      setBackground(weatherBackgrounds[condition] ?? weatherBackgrounds.default)

      const countryCode = weatherData.sys.country
      const countryRes = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`)
      if (countryRes.ok) {
        const countryData = await countryRes.json()
        setPopulation(countryData[0]?.population ?? null)
      }

    } catch (err: any) {
      setError(err.message || "Something went wrong.")
      setResponse({})
      setPopulation(null)
    }
  }

  function handleSearchInput(event: React.ChangeEvent<HTMLInputElement>) {
    setSearchInput(event.target.value)
  }

  return (
    <div style={{
      backgroundImage: background,
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "24px",
      padding: "2rem",
    }}>
      <Search onSearchInput={handleSearchInput} getWeather={getWeather} />
      {error && <p style={{ color: "#ff6b6b", fontSize: "14px" }}>{error}</p>}
      {response?.main && <WeatherContainer response={response} searchInput={searchInput} population={population} />}
    </div>
  )
}

export default App