import { test } from '@jest/globals'
import * as assert from 'assert'
import { iso8601Duration, ISO8601Duration, InvalidISO8601DurationError } from '../../rulr'

test('ISO 8601 Duration should not allow invalid string input', () => {
	const input = 0
	assert.throws(() => iso8601Duration(input), InvalidISO8601DurationError)
})

test('ISO 8601 Duration should allow valid ISO 8601 Duration', () => {
	const input = 'P3Y6M4DT12H30M5S'
	const output: ISO8601Duration = iso8601Duration(input)
	assert.strictEqual(output, input)
})

test('ISO 8601 Duration should allow valid ISO 8601 Duration using weeks', () => {
	const input = 'P4W'
	const output: ISO8601Duration = iso8601Duration(input)
	assert.strictEqual(output, input)
})

test('ISO 8601 Duration should not allow invalid ISO 8601 Duration missing P', () => {
	const input = '3Y6M4DT12H30M5S'
	assert.throws(() => iso8601Duration(input), InvalidISO8601DurationError)
})

test('ISO 8601 Duration should not allow invalid ISO 8601 Duration', () => {
	const input = 'P4W1D'
	assert.throws(() => iso8601Duration(input), InvalidISO8601DurationError)
})

test('ISO 8601 Duration should not allow a trailing T without a time component', () => {
	for (const input of ['P1DT', 'P1YT', '-P1DT']) {
		assert.throws(() => iso8601Duration(input), InvalidISO8601DurationError)
	}
})

test('ISO 8601 Duration should allow a decimal fraction on the lowest-order component', () => {
	for (const input of [
		'PT0.5H',
		'PT1.5M',
		'P1.5D',
		'P1.5Y',
		'P1Y2.5M',
		'PT1H2.5M',
		'P1W',
		'PT0.5S',
	]) {
		const output: ISO8601Duration = iso8601Duration(input)
		assert.strictEqual(output, input)
	}
})

test('ISO 8601 Duration should not allow a decimal fraction on a component that is not the lowest order', () => {
	for (const input of ['PT1.5H30M', 'P1.5DT1H', 'P1.5Y2M', 'PT1.5M1S']) {
		assert.throws(() => iso8601Duration(input), InvalidISO8601DurationError)
	}
})
