import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createChatResponse, parsePropertyQuery } from './propertyChat.mjs';

test('extracts city, maximum price, and bedroom count', () => {
  assert.deepEqual(
    parsePropertyQuery('Show me 2-bedroom apartments under $1,200 in New York'),
    {
      intent: 'search_property',
      entities: { city: 'New York', maxPrice: 1200, bedrooms: 2 },
    }
  );
});

test('returns matching listings and the expected reply', () => {
  assert.deepEqual(
    createChatResponse('Show me apartments under $1200 in New York'),
    {
      reply: 'Found 2 apartments under $1200 in New York.',
      results: [
        { id: 1, city: 'New York', bedrooms: 2, price: 1100 },
        { id: 2, city: 'New York', bedrooms: 1, price: 1150 },
      ],
    }
  );
});

test('returns a friendly response when no listing matches', () => {
  assert.deepEqual(createChatResponse('apartments in Miami'), {
    reply: 'No results found. Try changing your search filters.',
    results: [],
  });
});
