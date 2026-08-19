const fs = require('fs');
const path = require('path');
const { env } = require('../config/env.config');

function getTestEmailPool() {
  return env.testEmails;
}

function pickTestEmail() {
  const pool = getTestEmailPool();

  if (pool.length === 0) {
    return null;
  }

  if (pool.length === 1) {
    return pool[0];
  }

  const indexFile = path.join(process.cwd(), 'test-results', '.email-pool-index');
  let index = 0;

  try {
    index = Number.parseInt(fs.readFileSync(indexFile, 'utf8'), 10) || 0;
  } catch {
    index = 0;
  }

  const email = pool[index % pool.length];
  const nextIndex = (index + 1) % pool.length;

  fs.mkdirSync(path.dirname(indexFile), { recursive: true });
  fs.writeFileSync(indexFile, String(nextIndex));

  return email;
}

module.exports = { getTestEmailPool, pickTestEmail };
