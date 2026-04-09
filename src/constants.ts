export const cardStyle = {
  background: "rgba(255,255,255,0.15)",
  backdropFilter: "blur(10px)",
  padding: "24px",
  borderRadius: "16px",
  width: "260px",
  minHeight: "200px",
  border: "1px solid rgba(255,255,255,0.25)",
  color: "white",
}

export const weatherBackgrounds: Record<string, string> = {
  clear: "url('/backgrounds/Clear.jfif')",
  clouds: "url('/backgrounds/CloudyBackground.jfif')",
  rain: "url('/backgrounds/RainyBackground.avif')",
  drizzle: "url('/backgrounds/DrizzleBackground.jfif')",
  thunderstorm: "url('/backgrounds/ThunderBackground.jfif')",
  snow: "url('/backgrounds/SnowyBackground.jfif')",
  mist: "url('/backgrounds/MistBackground.jfif')",
  fog: "url('/backgrounds/MistBackground.jfif')",
  haze: "url('/backgrounds/MistBackground.jfif')",
  default: "url('/backgrounds/CloudyBackground.jfif')",
}

export const weatherIcons: Record<string, string> = {
  clear: "☀️",
  clouds: "☁️",
  rain: "🌧️",
  drizzle: "🌦️",
  thunderstorm: "⛈️",
  snow: "❄️",
  mist: "🌫️",
  fog: "🌫️",
  haze: "🌫️",
  default: "🌡️",
}