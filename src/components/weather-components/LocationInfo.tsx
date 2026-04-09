
import { cardStyle } from '../../constants'

function LocationInfo({ searchInput, population }: { searchInput: string, population: number | null }) {
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  })

  return (
    <div style={cardStyle}>
      <h2 style={{ marginBottom: "12px", fontSize: "20px" }}>📍 {searchInput}</h2>
      <p>🗓️ {date}</p>
      <p>👥 Population: {population ? population.toLocaleString() : "N/A"}</p>
    </div>
  )
}

export default LocationInfo