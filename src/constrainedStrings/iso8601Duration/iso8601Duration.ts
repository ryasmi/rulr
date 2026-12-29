import { BaseError } from 'make-error'
import { isString } from '../../valueRules/string/string'
import { Constrained } from '../../core'

export class InvalidISO8601DurationError extends BaseError {
	constructor() {
		super('expected ISO 8601 Duration')
	}
}

// A decimal fraction is only allowed on the lowest-order component present,
// and a `T` designator must be followed by at least one time component.
const integer = '\\d+'
const decimal = '\\d+(?:\\.\\d+)?'
const iso8601DurationRegex = new RegExp(
	'^(-?)P(?:' +
		// Time part present: the fraction may only appear on its last component.
		`(?:${integer}Y)?(?:${integer}M)?(?:${integer}[DW])?T(?:(?:${integer}H)?(?:${integer}M)?${decimal}S|(?:${integer}H)?${decimal}M|${decimal}H)` +
		'|' +
		// Date part only: the fraction may only appear on its last component.
		`(?:${integer}Y)?(?:${integer}M)?${decimal}[DW]|(?:${integer}Y)?${decimal}M|${decimal}Y` +
		')$'
)

export const iso8601DurationSymbol = Symbol()

export type ISO8601Duration = Constrained<typeof iso8601DurationSymbol, string>

export function isISO8601Duration(input: unknown): input is ISO8601Duration {
	return isString(input) && iso8601DurationRegex.test(input)
}

export function iso8601Duration(input: unknown) {
	if (isISO8601Duration(input)) {
		return input
	}
	throw new InvalidISO8601DurationError()
}
