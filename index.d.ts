// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/statuses 2.0 (DefinitelyTyped, MIT), so code
// typed against @types/statuses compiles unchanged.

type NumericAscii = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '0'
type NonNumericAscii<S> = S extends `${NumericAscii}` ? never : any

type IsNumericString<S extends string> = S extends `${number}` ? any : never

type IsNonNumericString<S extends string> = S extends `${NonNumericAscii<S>}${infer _}` ? any : never

export = status

declare const status: status

interface status {
  /** The message for a known status code; throws for any other. */
  (code: number): string
  /**
   * For a string that starts with a number, the message for that code; for
   * any other string, the code whose message it is (case-insensitive).
   * Throws for an unknown code or message.
   */
  <S extends string>(code: S): status.Result<S>

  /** Every known status code. */
  codes: number[]
  /** Lower-case message to status code. */
  code: { [msg: string]: number | undefined }
  /** The codes whose responses have no body (204, 205, 304). */
  empty: { [code: number]: boolean | undefined }
  /** Status code to message. */
  message: { [code: number]: string | undefined }
  /** The redirect codes (300, 301, 302, 303, 305, 307, 308). */
  redirect: { [code: number]: boolean | undefined }
  /** The codes worth retrying (502, 503, 504). */
  retry: { [code: number]: boolean | undefined }
}

declare namespace status {
  type Result<S extends string> =
    S extends IsNumericString<S> ? string : S extends IsNonNumericString<S> ? number : string | number
}
