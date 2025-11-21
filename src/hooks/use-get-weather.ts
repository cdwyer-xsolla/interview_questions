export enum City {
    NEW_YORK = "New York",
    LOS_ANGELES = "Los Angeles",
    CHICAGO = "Chicago",
    HOUSTON = "Houston",
    MIAMI = "Miami",
    SEATTLE = "Seattle",
}

type CityWeather = {
    averageTemperature: number;
    oddsOfPrecipitation: number;
    oddsOfHighWinds: number;
}

const citiesWeather: Record<City, CityWeather> = {
    [City.NEW_YORK]: {
        averageTemperature: 50,
        oddsOfPrecipitation: 0.2,
        oddsOfHighWinds: 0.2,
    },
    [City.LOS_ANGELES]: {
        averageTemperature: 60,
        oddsOfPrecipitation: 0.2,
        oddsOfHighWinds: 0.2,
    },
    [City.CHICAGO]: {
        averageTemperature: 40,
        oddsOfPrecipitation: 0.3,
        oddsOfHighWinds: 0.5,
    },
    [City.HOUSTON]: {
        averageTemperature: 80,
        oddsOfPrecipitation: 0.3,
        oddsOfHighWinds: 0.1,
    },
    [City.MIAMI]: {
        averageTemperature: 90,
        oddsOfPrecipitation: 0.5,
        oddsOfHighWinds: 0.2,
    },
    [City.SEATTLE]: {
        averageTemperature: 50,
        oddsOfPrecipitation: 0.9,
        oddsOfHighWinds: 0.4,
    },
};

const getRandomWeatherForCity = (city: City) => {
    const { averageTemperature, oddsOfPrecipitation, oddsOfHighWinds } = citiesWeather[city];
    const isPrecipitating = Math.random() < oddsOfPrecipitation;
    const isHighWinds = Math.random() < oddsOfHighWinds;
    const temperatureVariation = 1 + (Math.random() * 0.6 - 0.3);
    const temperature = Math.round(averageTemperature * temperatureVariation);
    return {
        temperature,
        isPrecipitating,
        isHighWinds,
    }
}

const getWeatherForCityForNextWeek = (city: City) => {
    return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(Date.now() + index * 24 * 60 * 60 * 1000);
        const formattedDate = `${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;
        return {
            index: index,
            date: formattedDate,
            ...getRandomWeatherForCity(city),
        }
    });
}

const defaultWeather = getWeatherForCityForNextWeek(City.NEW_YORK);

export const useWeatherForCity = (city: City) => {
    // Generate weather for the next week each time we switch cities
    return defaultWeather;
}