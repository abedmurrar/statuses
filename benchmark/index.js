'use strict'

// The fork against statuses 2.0.2 on the same calls: operations per second
// for each, and the ratio. Run with `npm run bench`. CI writes the table to
// the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('statuses-2.0.2')

const cases = {
  'status(404)': (s) => s(404),
  "status('404')": (s) => s('404'),
  "status('not found')": (s) => s('not found'),
  'status.message[404]': (s) => s.message[404],
  'status.empty[204]': (s) => s.empty[204]
}

async function main() {
  // the same results first
  for (const [name, fn] of Object.entries(cases)) {
    if (fn(fork) !== fn(reference)) throw new Error('different results for ' + name)
  }

  const rows = []
  for (const [name, fn] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('2.0.2', () => fn(reference))
    bench.add('fork', () => fn(fork))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| `' + name + '` | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 2.0.2 (ops/s) | fork (ops/s) | fork / 2.0.2 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
