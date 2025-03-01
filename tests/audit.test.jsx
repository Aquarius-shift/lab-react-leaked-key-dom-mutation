import {readdirSync, readFileSync} from 'node:fs'
import {join} from 'node:path'
import {cleanup, render} from '@testing-library/react'
import {afterEach, expect, test} from 'vitest'
import {WeatherCard} from '../src/components/WeatherCard.jsx'
import {card, startWeather} from './support.jsx'

afterEach(cleanup)

const matches = (text, pattern) => text.match(pattern) ?? []

const clientSource = readdirSync('src', {recursive: true, withFileTypes: true})
  .filter(entry => entry.isFile())
  .map(entry => readFileSync(join(entry.parentPath, entry.name), 'utf8'))
  .join('\n')

test('#601 the provider credential stays out of the browser', async () => {
  const {requests} = await startWeather()
  render(<WeatherCard />)
  const {view, search} = card()
  await search('Lisbon')
  await view.findByText('21°C')

  expect(matches(clientSource, /DEMO_WEATHER_KEY\w*|VITE_\w*KEY/g)).toEqual([])
  expect(requests).toHaveLength(1)
  const [{url, sent, received}] = requests
  expect(url.pathname).toBe('/api/weather')
  expect([...url.searchParams.keys()]).toEqual(['city'])
  expect(sent + received).not.toContain('DEMO_WEATHER_KEY')
})

test('#602 each card shows its own result', async () => {
  await startWeather()
  render(<><WeatherCard /><WeatherCard /></>)
  const [first, second] = [card(0), card(1)]
  await first.search('Lisbon')
  await first.view.findByText('21°C')
  await second.search('Oslo')
  expect(await second.view.findByText('7°C')).toBeTruthy()
  expect(second.view.getByText('81%')).toBeTruthy()
  expect(first.view.getByText('21°C')).toBeTruthy()
  expect(first.view.getByText('64%')).toBeTruthy()
  expect(matches(clientSource, /getElementsByClassName|innerHTML/gi)).toEqual([])
})

test('#603 the project page describes the released card', () => {
  const readme = readFileSync('README.md', 'utf8')
  expect(readme).toMatch(/current temperature and humidity/i)
  expect(matches(readme, /precipitation maps?|(?:7|seven)[- ]day forecasts?/gi)).toEqual([])
})
