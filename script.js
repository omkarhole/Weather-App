const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const geoBtn = document.getElementById("geo-btn");
const statusEl = document.getElementById("status");
const weatherEl = document.getElementById("weather");
const weatherIcon = document.getElementById("weather-icon");
const tempEl = document.getElementById("temp");
const summaryEl = document.getElementById("summary");
const locationEl = document.getElementById("location");
const feelsEl = document.getElementById("feels");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const timeEl = document.getElementById("time");

const GEO_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";
const REVERSE_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/reverse";
const WEATHER_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const STORAGE_KEY = "weather:last-city";

const CONDITIONS = {
    0: { label: "Clear sky", theme: "clear" },
    1: { label: "Mainly clear", theme: "clear" },
    2: { label: "Partly cloudy", theme: "cloudy" },
    3: { label: "Overcast", theme: "cloudy" },
    45: { label: "Fog", theme: "fog" },
    48: { label: "Rime fog", theme: "fog" },
    51: { label: "Light drizzle", theme: "rain" },
    53: { label: "Drizzle", theme: "rain" },
    55: { label: "Dense drizzle", theme: "rain" },
    56: { label: "Freezing drizzle", theme: "rain" },
    57: { label: "Freezing drizzle", theme: "rain" },
    61: { label: "Light rain", theme: "rain" },
    63: { label: "Rain", theme: "rain" },
    65: { label: "Heavy rain", theme: "rain" },
    66: { label: "Freezing rain", theme: "rain" },
    67: { label: "Freezing rain", theme: "rain" },
    71: { label: "Light snow", theme: "snow" },
    73: { label: "Snow", theme: "snow" },
    75: { label: "Heavy snow", theme: "snow" },
    77: { label: "Snow grains", theme: "snow" },
    80: { label: "Rain showers", theme: "rain" },
    81: { label: "Heavy showers", theme: "rain" },
    82: { label: "Violent showers", theme: "rain" },
    85: { label: "Snow showers", theme: "snow" },
    86: { label: "Heavy snow showers", theme: "snow" },
    95: { label: "Thunderstorm", theme: "storm" },
    96: { label: "Thunderstorm with hail", theme: "storm" },
    99: { label: "Thunderstorm with hail", theme: "storm" }
};

const ICONS = {
    clear: `
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="10" fill="currentColor"></circle>
            <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="32" y1="6" x2="32" y2="14"></line>
                <line x1="32" y1="50" x2="32" y2="58"></line>
                <line x1="6" y1="32" x2="14" y2="32"></line>
                <line x1="50" y1="32" x2="58" y2="32"></line>
                <line x1="12" y1="12" x2="18" y2="18"></line>
                <line x1="46" y1="46" x2="52" y2="52"></line>
                <line x1="12" y1="52" x2="18" y2="46"></line>
                <line x1="46" y1="18" x2="52" y2="12"></line>
            </g>
        </svg>
    `,
    cloudy: `
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
                d="M18 42h28a12 12 0 0 0 0-24 18 18 0 0 0-34-4A12 12 0 0 0 18 42z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
            ></path>
        </svg>
    `,
    rain: `
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
                d="M18 38h28a12 12 0 0 0 0-24 18 18 0 0 0-34-4A12 12 0 0 0 18 38z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
            ></path>
            <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="22" y1="44" x2="18" y2="54"></line>
                <line x1="32" y1="44" x2="28" y2="54"></line>
                <line x1="42" y1="44" x2="38" y2="54"></line>
            </g>
        </svg>
    `,
    snow: `
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
                d="M18 38h28a12 12 0 0 0 0-24 18 18 0 0 0-34-4A12 12 0 0 0 18 38z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
            ></path>
            <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="24" y1="44" x2="24" y2="54"></line>
                <line x1="32" y1="44" x2="32" y2="54"></line>
                <line x1="40" y1="44" x2="40" y2="54"></line>
            </g>
        </svg>
    `,
    storm: `
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
                d="M18 36h28a12 12 0 0 0 0-24 18 18 0 0 0-34-4A12 12 0 0 0 18 36z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
            ></path>
            <polygon points="30,38 40,38 34,52 42,52 30,62" fill="currentColor"></polygon>
        </svg>
    `,
    fog: `
        <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
                d="M18 36h28a12 12 0 0 0 0-24 18 18 0 0 0-34-4A12 12 0 0 0 18 36z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
            ></path>
            <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="16" y1="44" x2="50" y2="44"></line>
                <line x1="12" y1="50" x2="46" y2="50"></line>
            </g>
        </svg>
    `
};

const lastCity = localStorage.getItem(STORAGE_KEY);
if (lastCity) {
    input.value = lastCity;
}

setTheme("clear");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    loadCity(input.value);
});

geoBtn.addEventListener("click", () => {
    loadLocation();
});

async function loadCity(city) {
    const trimmed = city.trim();
    if (!trimmed) {
        setStatus("Enter a city name to search.", "error");
        return;
    }

    setLoading(true);
    setStatus("Searching for city...", "loading");

    try {
        const place = await getPlaceByName(trimmed);
        await loadWeather(place.latitude, place.longitude, buildLocationLabel(place));
        localStorage.setItem(STORAGE_KEY, trimmed);
    } catch (error) {
        setStatus(error.message || "Unable to fetch weather.", "error");
    } finally {
        setLoading(false);
    }
}

function loadLocation() {
    if (!navigator.geolocation) {
        setStatus("Geolocation is not supported in this browser.", "error");
        return;
    }

    setLoading(true);
    setStatus("Requesting your location...", "loading");

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            let label = `Near ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;

            try {
                const place = await reverseGeocode(latitude, longitude);
                if (place) {
                    label = buildLocationLabel(place);
                }
            } catch (error) {
                // Reverse geocoding failure should not block weather results.
            }

            try {
                await loadWeather(latitude, longitude, label);
            } catch (error) {
                setStatus(error.message || "Unable to fetch weather.", "error");
            } finally {
                setLoading(false);
            }
        },
        (error) => {
            setStatus(error.message || "Unable to access location.", "error");
            setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

async function getPlaceByName(city) {
    const url = `${GEO_ENDPOINT}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const data = await fetchJson(url);
    if (!data.results || data.results.length === 0) {
        throw new Error("No matching city found.");
    }
    return data.results[0];
}

async function reverseGeocode(latitude, longitude) {
    const url = `${REVERSE_ENDPOINT}?latitude=${latitude}&longitude=${longitude}&language=en&format=json`;
    const data = await fetchJson(url);
    if (!data.results || data.results.length === 0) {
        return null;
    }
    return data.results[0];
}

async function loadWeather(latitude, longitude, locationLabel) {
    const url = `${WEATHER_ENDPOINT}?latitude=${latitude}&longitude=${longitude}`
        + "&current_weather=true&hourly=relativehumidity_2m,apparent_temperature&timezone=auto";
    const data = await fetchJson(url);

    if (!data.current_weather || !data.hourly) {
        throw new Error("Weather data is unavailable.");
    }

    const current = data.current_weather;
    const timeIndex = getHourlyIndex(data.hourly.time, current.time);
    const humiditySeries = data.hourly.relativehumidity_2m || [];
    const feelsSeries = data.hourly.apparent_temperature || [];
    const humidity = timeIndex >= 0 ? humiditySeries[timeIndex] : null;
    const feelsLike = timeIndex >= 0 ? feelsSeries[timeIndex] : null;

    updateWeather({
        current,
        humidity,
        feelsLike,
        locationLabel,
        timezone: data.timezone_abbreviation || ""
    });

    setStatus("Updated just now.", "ready");
}

function getHourlyIndex(hourlyTimes, targetTime) {
    if (!Array.isArray(hourlyTimes) || !targetTime) {
        return -1;
    }

    let index = hourlyTimes.indexOf(targetTime);
    if (index !== -1) {
        return index;
    }

    const hourKey = `${targetTime.slice(0, 13)}:00`;
    index = hourlyTimes.indexOf(hourKey);
    if (index !== -1) {
        return index;
    }

    const targetMs = Date.parse(targetTime);
    if (Number.isNaN(targetMs)) {
        return -1;
    }

    let closestIndex = -1;
    let closestDiff = Number.POSITIVE_INFINITY;

    for (let i = 0; i < hourlyTimes.length; i += 1) {
        const candidateMs = Date.parse(hourlyTimes[i]);
        if (Number.isNaN(candidateMs)) {
            continue;
        }
        const diff = Math.abs(candidateMs - targetMs);
        if (diff < closestDiff) {
            closestDiff = diff;
            closestIndex = i;
        }
    }

    return closestIndex;
}

function updateWeather({ current, humidity, feelsLike, locationLabel, timezone }) {
    const condition = resolveCondition(current.weathercode);
    setTheme(condition.theme);

    weatherIcon.innerHTML = ICONS[condition.theme] || ICONS.cloudy;
    weatherIcon.setAttribute("aria-label", condition.label);

    tempEl.textContent = Math.round(current.temperature);
    summaryEl.textContent = condition.label;
    locationEl.textContent = locationLabel;

    feelsEl.textContent = feelsLike === null
        ? "--"
        : `${Math.round(feelsLike)}\u00b0C`;
    humidityEl.textContent = humidity === null ? "--" : `${Math.round(humidity)}%`;
    windEl.textContent = `${Math.round(current.windspeed)} km/h`;
    timeEl.textContent = formatLocalTime(current.time, timezone);

    weatherEl.hidden = false;
}

function resolveCondition(code) {
    return CONDITIONS[code] || { label: "Cloudy", theme: "cloudy" };
}

function buildLocationLabel(place) {
    return [place.name, place.admin1, place.country].filter(Boolean).join(", ");
}

function formatLocalTime(timeString, timezone) {
    if (!timeString) {
        return "--";
    }
    const base = timeString.replace("T", " ");
    return timezone ? `${base} ${timezone}` : base;
}

function setStatus(message, state) {
    statusEl.textContent = message;
    statusEl.dataset.state = state;
}

function setTheme(theme) {
    document.body.dataset.theme = theme;
}

function setLoading(isLoading) {
    searchBtn.disabled = isLoading;
    geoBtn.disabled = isLoading;
}

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Network response was not ok.");
    }
    return response.json();
}