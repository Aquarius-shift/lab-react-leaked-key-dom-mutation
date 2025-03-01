import {createServer} from 'node:http'
import {configure, screen, within} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {onTestFinished, vi} from 'vitest'
import {createWeatherHandler} from '../server/weather-api.js'

configure({asyncUtilTimeout: 3000})

export async function startWeather() {
  vi.stubEnv('WEATHER_API_KEY', 'DEMO_WEATHER_KEY_00001111')
  const handler = createWeatherHandler()
  const server = createServer((req, res) => handler(req, res, () => {
    res.writeHead(404, {'Content-Type': 'application/json'})
    res.end('{"error":"Not found"}')
  }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${server.address().port}`
  const realFetch = globalThis.fetch
  const requests = []

  vi.stubGlobal('fetch', async (input, {method, headers, body} = {}) => {
    const url = new URL(input, base)
    if (url.origin !== base) throw new Error('Only the local weather server is available')
    const response = await realFetch(url, {method, headers, body})
    requests.push({url, sent: JSON.stringify([url.href, headers, body]), received: await response.clone().text()})
    return response
  })
  onTestFinished(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    server.close()
    server.closeAllConnections()
  })
  return {requests}
}

export function card(index = 0) {
  const view = within(screen.getAllByRole('region', {name: 'Weather'})[index])
  return {
    view,
    async search(city) {
      const user = userEvent.setup()
      await user.clear(view.getByLabelText('City'))
      await user.type(view.getByLabelText('City'), city)
      await user.click(view.getByRole('button', {name: 'Search'}))
    }
  }
}
