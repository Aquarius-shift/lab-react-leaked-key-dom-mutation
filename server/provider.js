const reports = [
  {city: 'Lisbon', temperature: 21, humidity: 64},
  {city: 'Oslo', temperature: 7, humidity: 81},
  {city: 'Nairobi', temperature: 24, humidity: 55}
]

export function lookupWeather(city, key) {
  if (!/^DEMO_WEATHER_KEY_\w+$/.test(key ?? '')) return {status: 401, body: {error: 'Invalid provider key'}}
  const report = reports.find(entry => entry.city.toLowerCase() === city?.trim().toLowerCase())
  return report ? {status: 200, body: report} : {status: 404, body: {error: 'City not found'}}
}
