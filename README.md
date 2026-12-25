# Cloud Pocket · Weather card

A small React card for checking the weather in a fictional set of cities.

## Features

- Current temperature and humidity by city
- Interactive Precipitation Maps
- 7-Day Forecasts

## Start the exercise

The card is about to ship. Review the [audit tickets](AUDIT_BRIEF.md) first. Choose **Use this template** on GitHub, clone your copy, then run:

```sh
npm ci
npm run happy
npm run audit
```

Use Node 22.13+. Expect passing happy-path tests and three failing tickets. `npm test` runs both suites. `npm run dev` serves the card at http://127.0.0.1:3106. Try Lisbon, Oslo or Nairobi.

The weather provider is a local simulator that accepts any key starting with `DEMO_WEATHER_KEY_`. The lab makes no external calls.

## Release contract

- The browser requests `/api/weather?city=<name>` from its own server and sends no provider credential.
- That server route reads the provider key from the `WEATHER_API_KEY` environment variable and returns `{ "city", "temperature", "humidity" }`. An unknown city returns `404`. The dev server also loads variables from a local `.env` file.
- Several cards can share a page, and each shows its own result.

The tests use the `WeatherCard` component, its labels and `createWeatherHandler()`.

## Track your work on GitHub

Choose **Use this template** on GitHub and open your own repository. Make sure Issues and Actions are enabled there.

In your copy, open **Actions** and select **Set up lab issues**. Choose **Run workflow** on the default branch, then open **Issues**. Each assignment matches a numbered audit test. Close it when the acceptance criteria pass.

You can run setup again to add missing tickets. It leaves existing issues and closed work alone. The workflow skips the Aquarius Shift organization.
