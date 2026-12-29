import { BaseError } from 'make-error'
import { isString } from '../../valueRules/string/string'
import { Constrained } from '../../core'

export class InvalidISO8601FullDateError extends BaseError {
	constructor() {
		super('expected ISO 8601 Full Date')
	}
}

const iso8601FullDateRegex = /^\d\d\d\d-\d\d-\d\d$/i

export const iso8601FullDateSymbol = Symbol()

export type ISO8601FullDate = Constrained<typeof iso8601FullDateSymbol, string>

export function isISO8601FullDate(input: unknown): input is ISO8601FullDate {
	if (isString(input) && iso8601FullDateRegex.test(input)) {
		// `new Date` rolls out-of-range days into the next month, so check the
		// parsed components match the input to reject non-existent calendar dates.
		const date = new Date(input)
		if (isNaN(date.getTime())) {
			return false
		}
		const [year, month, day] = input.split('-').map(Number)
		return (
			date.getUTCFullYear() === year &&
			date.getUTCMonth() === month - 1 &&
			date.getUTCDate() === day
		)
	}
	return false
}

export function iso8601FullDate(input: unknown) {
	if (isISO8601FullDate(input)) {
		return input
	}
	throw new InvalidISO8601FullDateError()
}
