import WeatherInfo from "./WeatherInfo"
import LocationInfo from "./LocationInfo"

function WeatherContainer({ response, searchInput, population }: { response: any, searchInput: string, population: number | null }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
      <WeatherInfo response={response} />
      <LocationInfo searchInput={searchInput} population={population} />
    </div>
  )
}

export default WeatherContainer