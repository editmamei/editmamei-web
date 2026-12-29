// scripts/sync-prices.mjs takes the prices the site shows from Polar's products, and refuses whatever would show a wrong one.
import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { fromPolar } from '../scripts/sync-prices.mjs';

const real = globalThis.fetch;
afterEach(() => {
	globalThis.fetch = real;
});

const MONTH = '1ee9c196-0c45-44a1-bb4c-a61e4f846bf1';
const YEAR = 'd48b7b54-649b-4806-9ef7-936fe27c8331';
const SMALL = 'f789182d-67f4-419b-8ba5-59d4c8b9dbad';
const LARGE = 'cc30c7e1-bc55-4cae-8fe2-e62759061d3f';

const priced = (usd, eur, gbp) =>
	Object.entries({ usd, eur, gbp }).map(([price_currency, amount]) => ({
		price_currency,
		price_amount: amount * 100,
		amount_type: 'fixed',
		is_archived: false
	}));
const products = () => ({
	[MONTH]: { name: 'Month', recurring_interval: 'month', prices: priced(30, 33, 27) },
	[YEAR]: { name: 'Year', recurring_interval: 'year', prices: priced(300, 330, 270) },
	[SMALL]: { name: 'Small', recurring_interval: null, prices: priced(40, 44, 36) },
	[LARGE]: { name: 'Large', recurring_interval: null, prices: priced(50, 55, 45) }
});
/** Polar with these products; `change` alters them first. */
const polar = (change = () => {}) => {
	const all = products();
	change(all);
	globalThis.fetch = async (url) => {
		const id = new URL(url).pathname.split('/').at(-2);
		return all[id] ? Response.json(all[id]) : new Response('', { status: 404 });
	};
	return fromPolar();
};

test("the site shows the products' own prices, and what a year saves", async () => {
	const prices = await polar();
	assert.deepEqual(prices['pro-monthly'], { usd: 30, eur: 33, gbp: 27 });
	assert.deepEqual(prices['pro-annual'], { usd: 300, eur: 330, gbp: 270 });
	assert.deepEqual(prices['pro-annual-saving'], { usd: 60, eur: 66, gbp: 54 });
	assert.deepEqual(prices['connect-pack-2000'], { usd: 40, eur: 44, gbp: 36 });
	assert.deepEqual(prices['connect-pack-5000'], { usd: 50, eur: 55, gbp: 45 });
});

test('an old price of a product is not read', async () => {
	const prices = await polar((all) => {
		all[MONTH].prices.push({ ...priced(9, 9, 9)[0], is_archived: true });
	});
	assert.equal(prices['pro-monthly'].usd, 30);
});

for (const [what, change, message] of [
	['a product that is gone', (all) => delete all[YEAR], /404/],
	['an archived product', (all) => (all[MONTH].is_archived = true), /Month is archived/],
	['another pace', (all) => (all[YEAR].recurring_interval = 'month'), /Year renews every month/],
	['a pack that renews', (all) => (all[SMALL].recurring_interval = 'month'), /Small renews/],
	['a missing currency', (all) => all[LARGE].prices.pop(), /Large has no gbp price/],
	[
		'a price that is not fixed',
		(all) => (all[MONTH].prices[0].amount_type = 'custom'),
		/Month has no usd price/
	],
	[
		'two prices in one currency',
		(all) => all[MONTH].prices.push(priced(31, 33, 27)[0]),
		/two live usd prices/
	],
	[
		'one dollar amount with two meanings',
		(all) => (all[SMALL].prices = priced(30, 34, 27)),
		/two prices are \$30/
	]
])
	test(`nothing is written for ${what}`, async () => {
		await assert.rejects(polar(change), message);
	});
