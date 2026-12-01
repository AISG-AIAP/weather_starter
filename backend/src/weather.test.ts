import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SingaporeWeatherClient } from './weather.js';

// Bishan-ish coordinates used for every lookup.
const LAT = 1.35;
const LON = 103.85;

const twoHourForecast = {
  code: 0,
  data: {
    area_metadata: [
      { name: 'Bishan', label_location: { latitude: 1.35, longitude: 103.84 } },
      { name: 'Changi', label_location: { latitude: 1.36, longitude: 103.99 } },
    ],
    items: [
      {
        update_timestamp: '2026-12-01T20:30:00+08:00',
        timestamp: '2026-12-01T20:30:00+08:00',
        valid_period: { text: '8.30 pm to 10.30 pm' },
        forecasts: [
          { area: 'Bishan', forecast: 'Thundery Showers' },
          { area: 'Changi', forecast: 'Cloudy' },
        ],
      },
    ],
  },
};

// S_NEAR is closest but has no value in the latest reading, so it must be skipped.
function stationReading(near: number, far: number) {
  return {
    code: 0,
    data: {
      stations: [
        { id: 'S_NEAR', location: { latitude: 1.35, longitude: 103.85 } },
        { id: 'S_MID', location: { latitude: 1.36, longitude: 103.86 } },
        { id: 'S_FAR', location: { latitude: 1.3, longitude: 103.99 } },
      ],
      readings: [
        {
          timestamp: '2026-12-01T20:48:00+08:00',
          data: [
            { stationId: 'S_MID', value: near },
            { stationId: 'S_FAR', value: far },
          ],
        },
      ],
    },
  };
}

const regionMetadata = [
  { name: 'north', labelLocation: { latitude: 1.41803, longitude: 103.82 } },
  { name: 'south', labelLocation: { latitude: 1.29587, longitude: 103.82 } },
  { name: 'east', labelLocation: { latitude: 1.35735, longitude: 103.94 } },
  { name: 'west', labelLocation: { latitude: 1.35735, longitude: 103.7 } },
  { name: 'central', labelLocation: { latitude: 1.35735, longitude: 103.82 } },
];

function regional(reading: string, values: Record<string, number>) {
  return {
    code: 0,
    data: {
      regionMetadata,
      items: [
        {
          timestamp: '2026-12-01T20:00:00+08:00',
          updatedTimestamp: '2026-12-01T20:45:00+08:00',
          readings: { [reading]: values },
        },
      ],
    },
  };
}

function regionTexts(central: string, east: string) {
  const at = (text: string) => ({ code: 'XX', text });
  return {
    central: at(central),
    east: at(east),
    north: at(central),
    south: at(central),
    west: at(central),
  };
}

const twentyFourHourForecast = {
  code: 0,
  data: {
    records: [
      {
        date: '2026-12-01',
        timestamp: '2026-12-01T17:30:00+08:00',
        updatedTimestamp: '2026-12-01T19:41:07+08:00',
        general: {
          forecast: { code: 'TL', text: 'Thundery Showers' },
          temperature: { low: 24, high: 34, unit: 'Degrees Celsius' },
        },
        periods: [
          {
            timePeriod: { text: '6 pm 01 Dec to 6 am 02 Dec' },
            regions: regionTexts('Cloudy', 'Partly Cloudy (Night)'),
          },
          {
            timePeriod: { text: '6 am to Midday 02 Dec' },
            regions: regionTexts('Fair (Day)', 'Fair (Day)'),
          },
          {
            timePeriod: { text: 'Midday to 6 pm 02 Dec' },
            regions: regionTexts('Thundery Showers', 'Showers'),
          },
        ],
      },
    ],
  },
};

const fourDayForecast = {
  items: [
    {
      update_timestamp: '2026-12-01T17:51:04+08:00',
      timestamp: '2026-12-01T17:38:00+08:00',
      forecasts: [
        {
          date: '2026-12-02',
          forecast: 'Afternoon thundery showers',
          temperature: { low: 24, high: 34 },
        },
        {
          date: '2026-12-03',
          forecast: 'Afternoon thundery showers',
          temperature: { low: 24, high: 33 },
        },
        {
          date: '2026-12-04',
          forecast: 'Fair and warm',
          temperature: { low: 25, high: 33 },
        },
        {
          date: '2026-12-05',
          forecast: 'Thundery showers',
          temperature: { low: 24, high: 32 },
        },
      ],
    },
  ],
};

const bodies: Record<string, unknown> = {
  'two-hr-forecast': twoHourForecast,
  'air-temperature': stationReading(26.4, 31),
  'relative-humidity': stationReading(94.4, 60),
  rainfall: stationReading(1.2, 0),
  'wind-speed': stationReading(3.5, 12),
  'wind-direction': stationReading(167, 20),
  'twenty-four-hr-forecast': twentyFourHourForecast,
  '4-day-weather-forecast': fourDayForecast,
  psi: regional('psi_twenty_four_hourly', {
    north: 41,
    south: 40,
    east: 42,
    west: 48,
    central: 44,
  }),
  pm25: regional('pm25_one_hourly', {
    north: 7,
    south: 10,
    east: 6,
    west: 5,
    central: 9,
  }),
  uv: {
    code: 0,
    data: {
      records: [
        {
          timestamp: '2026-12-01T13:00:00+08:00',
          updatedTimestamp: '2026-12-01T13:11:00+08:00',
          index: [
            { hour: '2026-12-01T13:00:00+08:00', value: 10 },
            { hour: '2026-12-01T12:00:00+08:00', value: 8 },
          ],
        },
      ],
    },
  },
};

function endpointOf(url: string): string {
  return url.split('/').pop() ?? '';
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('SingaporeWeatherClient.getCurrentWeather', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn(async (url: string) => json(bodies[endpointOf(url)]));
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('combines the 2-hour condition with station, UV and air quality readings', async () => {
    const weather = await new SingaporeWeatherClient().getCurrentWeather(LAT, LON);

    expect(weather).toMatchObject({
      condition: 'Thundery Showers',
      area: 'Bishan',
      valid_period_text: '8.30 pm to 10.30 pm',
      temperature_c: 26.4,
      humidity_percent: 94.4,
      rainfall_mm: 1.2,
      wind_speed_knots: 3.5,
      wind_direction_degrees: 167,
      uv_index: 10,
      psi_twenty_four_hourly: 44,
      pm25_one_hourly: 9,
      air_quality_region: 'central',
      forecast_low_c: 24,
      forecast_high_c: 34,
      forecast_periods: [
        { label: '6 pm 01 Dec to 6 am 02 Dec', forecast: 'Cloudy' },
        { label: '6 am to Midday 02 Dec', forecast: 'Fair (Day)' },
        { label: 'Midday to 6 pm 02 Dec', forecast: 'Thundery Showers' },
      ],
      daily_forecast: [
        {
          date: '2026-12-02',
          forecast: 'Afternoon thundery showers',
          temperature_low_c: 24,
          temperature_high_c: 34,
        },
        {
          date: '2026-12-03',
          forecast: 'Afternoon thundery showers',
          temperature_low_c: 24,
          temperature_high_c: 33,
        },
        {
          date: '2026-12-04',
          forecast: 'Fair and warm',
          temperature_low_c: 25,
          temperature_high_c: 33,
        },
        {
          date: '2026-12-05',
          forecast: 'Thundery showers',
          temperature_low_c: 24,
          temperature_high_c: 32,
        },
      ],
    });
    expect(fetchMock.mock.calls.map(([url]) => endpointOf(url)).sort()).toEqual([
      '4-day-weather-forecast',
      'air-temperature',
      'pm25',
      'psi',
      'rainfall',
      'relative-humidity',
      'twenty-four-hr-forecast',
      'two-hr-forecast',
      'uv',
      'wind-direction',
      'wind-speed',
    ]);
  });

  it('keeps the other fields when one reading endpoint fails', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      endpointOf(url) === 'relative-humidity'
        ? json({ code: 500, errorMsg: 'Internal error' }, 500)
        : json(bodies[endpointOf(url)]),
    );

    const weather = await new SingaporeWeatherClient().getCurrentWeather(LAT, LON);

    expect(weather.condition).toBe('Thundery Showers');
    expect(weather.temperature_c).toBe(26.4);
    expect(weather.humidity_percent).toBeNull();
    expect(weather.rainfall_mm).toBe(1.2);
    expect(weather.uv_index).toBe(10);
  });

  it('still returns readings when the 2-hour forecast is unavailable', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      endpointOf(url) === 'two-hr-forecast' ? json({}, 500) : json(bodies[endpointOf(url)]),
    );

    const weather = await new SingaporeWeatherClient().getCurrentWeather(LAT, LON);

    expect(weather.condition).toBe('Unavailable');
    expect(weather.temperature_c).toBe(26.4);
  });

  it('reuses cached responses across locations', async () => {
    const client = new SingaporeWeatherClient();
    await client.getCurrentWeather(LAT, LON);
    await client.getCurrentWeather(1.36, 103.99);
    expect(fetchMock).toHaveBeenCalledTimes(11);

    await new SingaporeWeatherClient({ cacheTtlMs: 0 }).getCurrentWeather(LAT, LON);
    expect(fetchMock).toHaveBeenCalledTimes(22);
  });

  it('does not cache failed responses', async () => {
    let temperatureCalls = 0;
    fetchMock.mockImplementation(async (url: string) => {
      if (endpointOf(url) === 'air-temperature' && temperatureCalls++ === 0) return json({}, 500);
      return json(bodies[endpointOf(url)]);
    });

    const client = new SingaporeWeatherClient();
    expect((await client.getCurrentWeather(LAT, LON)).temperature_c).toBeNull();
    expect((await client.getCurrentWeather(LAT, LON)).temperature_c).toBe(26.4);
  });

  it('retries a rate-limited endpoint once, then gives up', async () => {
    let uvCalls = 0;
    fetchMock.mockImplementation(async (url: string) => {
      if (endpointOf(url) === 'uv' && uvCalls++ === 0) return json({ code: 24 }, 429);
      return json(bodies[endpointOf(url)]);
    });
    const client = new SingaporeWeatherClient({ rateLimitRetryDelayMs: 0 });
    expect((await client.getCurrentWeather(LAT, LON)).uv_index).toBe(10);
    expect(uvCalls).toBe(2);

    uvCalls = 0;
    fetchMock.mockImplementation(async (url: string) => {
      if (endpointOf(url) === 'uv') {
        uvCalls += 1;
        return json({ code: 24 }, 429);
      }
      return json(bodies[endpointOf(url)]);
    });
    const limited = new SingaporeWeatherClient({ rateLimitRetryDelayMs: 0 });
    expect((await limited.getCurrentWeather(LAT, LON)).uv_index).toBeNull();
    expect(uvCalls).toBe(2);
  });

  it('reads air quality for the region nearest the location', async () => {
    const weather = await new SingaporeWeatherClient().getCurrentWeather(1.36, 103.99);
    expect(weather).toMatchObject({
      air_quality_region: 'east',
      psi_twenty_four_hourly: 42,
      pm25_one_hourly: 6,
    });
  });

  it('keeps PSI when PM2.5 fails, and clears both when both fail', async () => {
    let failing = ['pm25'];
    fetchMock.mockImplementation(async (url: string) =>
      failing.includes(endpointOf(url)) ? json({}, 500) : json(bodies[endpointOf(url)]),
    );

    const partial = await new SingaporeWeatherClient().getCurrentWeather(LAT, LON);
    expect(partial).toMatchObject({
      psi_twenty_four_hourly: 44,
      pm25_one_hourly: null,
      air_quality_region: 'central',
    });

    failing = ['pm25', 'psi'];
    const none = await new SingaporeWeatherClient().getCurrentWeather(LAT, LON);
    expect(none).toMatchObject({
      psi_twenty_four_hourly: null,
      pm25_one_hourly: null,
      air_quality_region: null,
      temperature_c: 26.4,
    });
  });

  it('uses the nearest region for 24-hour periods', async () => {
    const weather = await new SingaporeWeatherClient().getCurrentWeather(1.36, 103.99);
    expect(weather.forecast_periods.map((period) => period.forecast)).toEqual([
      'Partly Cloudy (Night)',
      'Fair (Day)',
      'Showers',
    ]);
  });

  it('leaves forecasts empty when the forecast endpoints fail', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      ['twenty-four-hr-forecast', '4-day-weather-forecast'].includes(endpointOf(url))
        ? json({}, 500)
        : json(bodies[endpointOf(url)]),
    );

    const weather = await new SingaporeWeatherClient().getCurrentWeather(LAT, LON);
    expect(weather).toMatchObject({
      forecast_low_c: null,
      forecast_high_c: null,
      forecast_periods: [],
      daily_forecast: [],
      condition: 'Thundery Showers',
      temperature_c: 26.4,
    });
  });
});
