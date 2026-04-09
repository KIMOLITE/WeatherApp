import { cardStyle, weatherIcons } from '../../constants'

function WeatherInfo({ response }: { response: any }) {
  if (!response?.main) return null

  const { name, main, weather, wind, clouds, sys } = response
  const condition = weather[0]?.main?.toLowerCase()
  const icon = weatherIcons[condition] ?? weatherIcons.default

  return (
    <div style={cardStyle}>
      <h2 style={{ marginBottom: "12px", fontSize: "20px" }}>
        {icon} {name}, {sys?.country}
      </h2>
      <p>{Math.round(main?.temp)}°C (feels like {Math.round(main?.feels_like)}°C) - {weather[0]?.description}</p>
      <p>💨 Wind speed: {wind?.speed} km/h</p>
      <p>☁️ Clouds: {clouds?.all}%</p>
      <p>💧 Humidity: {main?.humidity}%</p>
      <p>🔵 Pressure: {main?.pressure} hPa</p>
    </div>
  )
}

export default WeatherInfo