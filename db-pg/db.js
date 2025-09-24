
// db/index.js
const { Pool } = require("pg");
const logger = require("../logger"); // re-use your logger module

let pool;

function mustConnect(dbURL) {
  pool = new Pool({
    connectionString: dbURL,
    max: 10, // max open connections
    idleTimeoutMillis: 5 * 60 * 1000, // 5 min
    connectionTimeoutMillis: 30 * 1000, // 30 sec
  });

  pool.on("error", (err) => {
    logger.error("Unexpected DB error", err);
    process.exit(1);
  });

  return pool;
}

async function ping() {
  if (!pool) throw new Error("DB not initialized. Call mustConnect first.");
  try {
    await pool.query("SELECT 1");
    logger.info("DB ping successful");
  } catch (err) {
    logger.error("DB ping failed", err);
    process.exit(1);
  }
}

module.exports = {
  mustConnect,
  ping,
};
