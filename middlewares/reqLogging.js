
function reqLoggingMiddleware() {
  return (req, res, next) => {
    const start = process.hrtime.bigint();
    const requestId = req.id || req.headers["x-request-id"] || generateRequestId();

    req.log = req.log.child({
      request_id: requestId,
      method: req.method,
      path: req.originalUrl
    });

    res.on("finish", () => {
      const end = process.hrtime.bigint();
      const durationMs = Number(end - start) / 1e6;

      req.log.info({
        status: res.statusCode,
        duration: durationMs.toFixed(2) + "ms",
        ip_address: req.ip
      }, "Request completed");
    });

    next();
  };
}

function generateRequestId() {
  return Math.random().toString(36).substring(2, 10);
}

module.exports = { reqLoggingMiddleware };
