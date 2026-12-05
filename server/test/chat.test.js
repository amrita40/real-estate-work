const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const express = require('express');
const chat = require('../routes/chatRoute');
const { parsePropertyQuery } = require('../utils/propertyChat');

let server;
let baseUrl;

before(async () => {
    const app = express();
    app.use(express.json());
    app.use('/chat', chat);
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
    });
});

test('extracts city, maximum price, and bedroom count', () => {
    assert.deepEqual(
        parsePropertyQuery('Show me 2-bedroom apartments under $1,200 in New York'),
        {
            intent: 'search_property',
            entities: { city: 'New York', maxPrice: 1200, bedrooms: 2 },
        }
    );
});

test('returns matching listings and the expected reply', async () => {
    const response = await fetch(`${baseUrl}/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Origin: 'https://amrita40.github.io',
        },
        body: JSON.stringify({ message: 'Show me apartments under $1200 in New York' }),
    });

    assert.equal(response.status, 200);
    assert.equal(response.headers.get('access-control-allow-origin'), '*');
    assert.deepEqual(await response.json(), {
        reply: 'Found 2 apartments under $1200 in New York.',
        results: [
            { id: 1, city: 'New York', bedrooms: 2, price: 1100 },
            { id: 2, city: 'New York', bedrooms: 1, price: 1150 },
        ],
    });
});

test('allows cross-origin JSON preflight requests', async () => {
    const response = await fetch(`${baseUrl}/chat`, {
        method: 'OPTIONS',
        headers: {
            Origin: 'https://amrita40.github.io',
            'Access-Control-Request-Method': 'POST',
            'Access-Control-Request-Headers': 'content-type',
        },
    });

    assert.equal(response.status, 204);
    assert.equal(response.headers.get('access-control-allow-origin'), '*');
    assert.match(response.headers.get('access-control-allow-methods'), /POST/);
});

test('returns a friendly response when no listing matches', async () => {
    const response = await fetch(`${baseUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Show me apartments under $500 in Austin' }),
    });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
        reply: 'No results found. Try changing your search filters.',
        results: [],
    });
});

test('does not drop an unlisted city filter', async () => {
    const response = await fetch(`${baseUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Show me apartments in Miami' }),
    });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
        reply: 'No results found. Try changing your search filters.',
        results: [],
    });
});

test('rejects missing or blank messages', async () => {
    for (const body of [{}, { message: '  ' }]) {
        const response = await fetch(`${baseUrl}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        assert.equal(response.status, 400);
        assert.deepEqual(await response.json(), {
            error: 'Please provide a non-empty message.',
        });
    }
});
