// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other.
import status = require('..')
import implementation = require('../src/index')

const declared: typeof implementation = status
const implemented: typeof status = implementation
void [declared, implemented]

// what @types/statuses users write
const message: string = status(200)
const code: number = status('OK')
const fromNumeric: string = status('404')
declare const unknownString: string
const either: string | number = status(unknownString)
const codes: number[] = status.codes
const maybeMessage: string | undefined = status.message[200]
const maybeCode: number | undefined = status.code['not found']
const empty: boolean | undefined = status.empty[204]
const redirect: boolean | undefined = status.redirect[301]
const retry: boolean | undefined = status.retry[503]
const result: status.Result<'200'> = 'OK'
void [message, code, fromNumeric, either, codes, maybeMessage, maybeCode, empty, redirect, retry, result]

// @ts-expect-error a number or a string
status({})
// @ts-expect-error the code is required
status()
// @ts-expect-error a numeric string gives the message, not a number
const wrong: number = status('200')
void wrong
