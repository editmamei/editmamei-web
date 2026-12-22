// While LAUNCH_HOLD.md exists, both ways to the live site stop before they build or move anything.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const file of ['deploy.yml', 'web-release.yml'])
	test(`${file} refuses while a launch is on hold, before its first build step`, () => {
		const yml = readFileSync(new URL(`../.github/workflows/${file}`, import.meta.url), 'utf8');
		const hold = yml.indexOf('[ -f LAUNCH_HOLD.md ]');
		assert.ok(hold > 0, 'the check is there');
		assert.ok(hold > yml.indexOf('actions/checkout@'), 'after the files are checked out');
		assert.ok(hold < yml.indexOf('run: npm ci'), 'before anything is installed or built');
		assert.match(yml.slice(hold, hold + 200), /exit 1/);
	});
