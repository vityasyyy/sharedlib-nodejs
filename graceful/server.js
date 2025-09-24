
// server/index.js
const http = require("http");
const logger = require("../logger");

function runGracefully(app, port, db) {
  const server = http.createServer(app);

  server.listen(port, () => {
    logger.info(`Server starting on port ${port}`);
  });

  const shutdown = async () => {
    logger.info("Shutdown signal received. Closing server...");

    server.close((err) => {
      if (err) {
        logger.error("Server shutdown error", err);
      } else {
        logger.info("Server closed");
      }
    });

    if (db) {
      try {
        await db.end();
        logger.info("DB pool closed");
      } catch (err) {
        logger.error("DB close error", err);
      }
    }
  };

  // handle SIGINT/SIGTERM like in Go
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

module.exports = {
  runGracefully,
};
