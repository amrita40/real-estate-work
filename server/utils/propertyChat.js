const properties = require('../data/properties.json');

const cityNames = [...new Set(properties.map((property) => property.city))]
    .sort((left, right) => right.length - left.length);

function parsePropertyQuery(message) {
    const normalizedMessage = message.toLowerCase();
    const knownCity = cityNames.find((name) =>
        normalizedMessage.includes(name.toLowerCase())
    );
    const cityMatch = knownCity
        ? null
        : message.match(
            /\bin\s+([a-z][a-z .'-]*?)(?=\s+(?:under|below|less than|up to|no more than|max(?:imum)?|with|for|and|\d+\s*(?:bed(?:room)?s?|br))\b|[?.!,]|$)/i
        );
    const city = knownCity || (cityMatch
        ? cityMatch[1]
            .trim()
            .replace(/\s+/g, ' ')
            .replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
        : undefined);
    const priceMatch = normalizedMessage.match(
        /(?:under|below|less than|up to|no more than|max(?:imum)?(?: of)?)\s*\$?\s*([\d,]+)/
    );
    const bedroomMatch = normalizedMessage.match(
        /(\d+)\s*-?\s*(?:bed(?:room)?s?|br)\b/
    );

    return {
        intent: 'search_property',
        entities: {
            ...(city ? { city } : {}),
            ...(priceMatch
                ? { maxPrice: Number(priceMatch[1].replace(/,/g, '')) }
                : {}),
            ...(bedroomMatch ? { bedrooms: Number(bedroomMatch[1]) } : {}),
        },
    };
}

function searchProperties(entities) {
    return properties.filter((property) =>
        (entities.city === undefined || property.city === entities.city)
        && (entities.maxPrice === undefined || property.price <= entities.maxPrice)
        && (entities.bedrooms === undefined || property.bedrooms === entities.bedrooms)
    );
}

function createChatResponse(message) {
    const { intent, entities } = parsePropertyQuery(message);
    const results = searchProperties(entities);

    if (results.length === 0) {
        return { reply: 'No results found. Try changing your search filters.', results };
    }

    const location = entities.city ? ` in ${entities.city}` : '';
    const price = entities.maxPrice ? ` under $${entities.maxPrice}` : '';
    const bedrooms = entities.bedrooms
        ? ` with ${entities.bedrooms} bedrooms`
        : '';

    return {
        reply: `Found ${results.length} ${results.length === 1 ? 'apartment' : 'apartments'}${price}${location}${bedrooms}.`,
        results,
    };
}

module.exports = { createChatResponse, parsePropertyQuery, searchProperties };
