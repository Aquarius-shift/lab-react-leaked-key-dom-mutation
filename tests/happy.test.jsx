import {cleanup, render} from '@testing-library/react'
import {afterEach, expect, test} from 'vitest'
import {WeatherCard} from '../src/components/WeatherCard.jsx'
import {card, startWeather} from './support.jsx'

afterEach(cleanup)

test('searching shows the weather for a city', async () => {
  await startWeather()
  render(<WeatherCard />)
  const {view, search} = card()
  await search('Lisbon')
  expect(await view.findByText('21°C')).toBeTruthy()
  expect(view.getByText('64%')).toBeTruthy()
  expect(view.getByRole('heading', {name: 'Lisbon'})).toBeTruthy()
})

test('a second search replaces the first result', async () => {
  await startWeather()
  render(<WeatherCard />)
  const {view, search} = card()
  await search('Lisbon')
  await view.findByText('21°C')
  await search('Oslo')
  expect(await view.findByText('7°C')).toBeTruthy()
  expect(view.queryByText('21°C')).toBeNull()
})

test('an unknown city shows a message that clears on the next search', async () => {
  await startWeather()
  render(<WeatherCard />)
  const {view, search} = card()
  await search('Atlantis')
  expect((await view.findByRole('alert')).textContent).toBe('City not found')
  await search('Nairobi')
  expect(await view.findByText('24°C')).toBeTruthy()
  expect(view.queryByRole('alert')).toBeNull()
})
