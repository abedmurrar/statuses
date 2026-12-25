2.0.3-fork.0 / unreleased
=========================

  * Fork of statuses 2.0.2 at abedmurrar/statuses, with the same behaviour
    and the same `codes.json`
    (jshttp/statuses, by Douglas Christopher Wilson, Jonathan Ong and
    contributors, MIT License)
  * Strict TypeScript in `src/index.ts`, compiled to CommonJS, with
    hand-written `index.d.ts` in the shape of `@types/statuses` 2.0
  * `import` sees the same names as in 2.0.2 (only `default`, no
    `__esModule`)
  * Requires Node.js 22 or newer
  * No `var`: `const` and `let` (Biome's `noVar` rule)
  * Tests on `node:test`, plus a differential test against statuses 2.0.2
    on random values, every known code and message, the maps and the names
    `import` lists
  * Upstream's `build` script (merging the code lists into `codes.json`) is
    now `build-codes`; `build` compiles the TypeScript
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage,
    benchmark. Upstream's CodeQL, dependency review, Scorecard and
    Dependabot setup is removed (it needs upstream's configuration)

2.0.2 / 2025-06-06
==================

  * Migrate to `String.prototype.slice()`

2.0.1 / 2021-01-03
==================

  * Fix returning values from `Object.prototype`

2.0.0 / 2020-04-19
==================

  * Drop support for Node.js 0.6
  * Fix messaging casing of `418 I'm a Teapot`
  * Remove code 306
  * Remove `status[code]` exports; use `status.message[code]`
  * Remove `status[msg]` exports; use `status.code[msg]`
  * Rename `425 Unordered Collection` to standard `425 Too Early`
  * Rename `STATUS_CODES` export to `message`
  * Return status message for `statuses(code)` when given code

1.5.0 / 2018-03-27
==================

  * Add `103 Early Hints`

1.4.0 / 2017-10-20
==================

  * Add `STATUS_CODES` export

1.3.1 / 2016-11-11
==================

  * Fix return type in JSDoc

1.3.0 / 2016-05-17
==================

  * Add `421 Misdirected Request`
  * perf: enable strict mode

1.2.1 / 2015-02-01
==================

  * Fix message for status 451
    - `451 Unavailable For Legal Reasons`

1.2.0 / 2014-09-28
==================

  * Add `208 Already Repored`
  * Add `226 IM Used`
  * Add `306 (Unused)`
  * Add `415 Unable For Legal Reasons`
  * Add `508 Loop Detected`

1.1.1 / 2014-09-24
==================

  * Add missing 308 to `codes.json`

1.1.0 / 2014-09-21
==================

  * Add `codes.json` for universal support

1.0.4 / 2014-08-20
==================

  * Package cleanup

1.0.3 / 2014-06-08
==================

  * Add 308 to `.redirect` category

1.0.2 / 2014-03-13
==================

  * Add `.retry` category

1.0.1 / 2014-03-12
==================

  * Initial release
