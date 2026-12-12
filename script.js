document.addEventListener("DOMContentLoaded", () => {
    const texts = {
        ua: {
            lang: "Мова:",
            theme: "Тема:",
            light: "Світла",
            dark: "Темна",
            weatherTitle: "Погода",
            cityPlaceholder: "Місто",
            searchBtn: "Пошук",
            loading: "Завантаження...",
            error: "Місто не знайдено або помилка мережі.",
            notesTitle: "Нотатки",
            notePlaceholder: "Напишіть щось...",
            saveBtn: "Зберегти",
            clearBtn: "Очистити",
            cityLabel: "Місто:",
            tempLabel: "Температура:",
            windLabel: "Вітер:",
            windUnit: "км/год"
        },
        en: {
            lang: "Language:",
            theme: "Theme:",
            light: "Light",
            dark: "Dark",
            weatherTitle: "Weather",
            cityPlaceholder: "City",
            searchBtn: "Search",
            loading: "Loading...",
            error: "City not found or network error.",
            notesTitle: "Notes",
            notePlaceholder: "Write something...",
            saveBtn: "Save",
            clearBtn: "Clear",
            cityLabel: "City:",
            tempLabel: "Temperature:",
            windLabel: "Wind:",
            windUnit: "km/h"
        }
    };

    let lang = "ua";

    const langSelect = document.getElementById("lang-select");
    const themeSelect = document.getElementById("theme-select");
    const cityInput = document.getElementById("city-input");
    const weatherBtn = document.getElementById("weather-btn");
    const weatherDisplay = document.getElementById("weather-display");
    const noteInput = document.getElementById("note-input");
    const saveBtn = document.getElementById("save-btn");
    const clearBtn = document.getElementById("clear-btn");
    const notesContainer = document.getElementById("notes-container");

    function updateUI() {
        const t = texts[lang];
        document.getElementById("lang-label").textContent = t.lang;
        document.getElementById("theme-label").textContent = t.theme;
        themeSelect.options.item(0).textContent = t.light;
        themeSelect.options.item(1).textContent = t.dark;
        document.getElementById("weather-title").textContent = t.weatherTitle;
        cityInput.placeholder = t.cityPlaceholder;
        weatherBtn.textContent = t.searchBtn;
        document.getElementById("notes-title").textContent = t.notesTitle;
        noteInput.placeholder = t.notePlaceholder;
        saveBtn.textContent = t.saveBtn;
        clearBtn.textContent = t.clearBtn;
    }

    async function fetchWeather() {
        const query = cityInput.value.trim();
        const t = texts[lang];
        if (!query) return;

        weatherDisplay.textContent = t.loading;

        try {
            const host = ["https://", "wttr", ".in/"].join("");
            const url = host + encodeURIComponent(query) + "?format=j1";
            const response = await fetch(url);
            if (!response.ok) throw new Error("Network error");

            const data = await response.json();
            const current = data.current_condition.at(0);
            const area = data.nearest_area.at(0);

            const cityName = area && area.areaName && area.areaName.at(0)
                ? area.areaName.at(0).value
                : query;
            const temp = current.temp_C;
            const wind = current.windspeedKmph;

            weatherDisplay.innerHTML =
                "<div>" + t.cityLabel + " <b>" + cityName + "</b></div>" +
                "<div>" + t.tempLabel + " <b>" + temp + "°C</b></div>" +
                "<div>" + t.windLabel + " <b>" + wind + " " + t.windUnit + "</b></div>";
        } catch (err) {
            weatherDisplay.innerHTML = "<span style='color:#dc3545'>" + t.error + "</span>";
        }
    }

    function addNote() {
        const value = noteInput.value.trim();
        if (!value) return;

        const item = document.createElement("div");
        item.className = "note-item";
        item.textContent = value;
        notesContainer.prepend(item);
        noteInput.value = "";
    }

    langSelect.addEventListener("change", () => {
        lang = langSelect.value;
        updateUI();
    });

    themeSelect.addEventListener("change", () => {
        document.documentElement.setAttribute("data-theme", themeSelect.value);
    });

    weatherBtn.addEventListener("click", fetchWeather);

    cityInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") fetchWeather();
    });

    saveBtn.addEventListener("click", addNote);

    clearBtn.addEventListener("click", () => {
        noteInput.value = "";
    });
});
