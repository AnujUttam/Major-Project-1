const axios = require("axios");

const MAPTILER_API_KEY = process.env.MAPTILER_API_KEY;

async function geocode(location) {
    try {
        const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(
            location
        )}.json?key=${MAPTILER_API_KEY}`;

        const response = await axios.get(url);

        if (response.data.features.length === 0) {
            return null;
        }

        const coordinates =
            response.data.features[0].geometry.coordinates;

        return {
            lng: coordinates[0],
            lat: coordinates[1]
        };
    } catch (err) {
        console.log(err);
        return null;
    }
}

module.exports = geocode;