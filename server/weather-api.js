import {lookupWeather} from './provider.js'

function sendJson(res, {status, body}) {
  res.writeHead(status, {'Content-Type': 'application/json'})
  res.end(JSON.stringify(body))
}

export function createWeatherHandler() {
  return (req, res, next) => {
    const {pathname, searchParams} = new URL(req.url, 'http://localhost')
    if (pathname === '/provider/weather') {
      return sendJson(res, lookupWeather(searchParams.get('city'), searchParams.get('key')))
    }
    next()
  }
}
