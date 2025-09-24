
const pino = require("pino");
const pinoHttp = require("pino-http");

let Log;
let ErrorLog;

function initLogger(serviceName, production = false) {
  const level = production ? "info" : "debug";

  const baseConfig = {
    level,
    base: { service: serviceName },
    timestamp: pino.stdTimeFunctions.isoTime
  };

  Log = pino(baseConfig, pino.destination(1));
  ErrorLog = pino(baseConfig, pino.destination(2));

  return { Log, ErrorLog };
}

function attachLogger(serviceName, production = false) {
  const level = production ? "info" : "debug";

  return pinoHttp({
    level,
    customProps: (req, _) => ({
      service: serviceName,
      request_id: req.id || req.headers["x-request-id"]
    })
  });
}

function fromContext(req) {
  return req.log || Log;
}

function logDebugCtx(req, message, fields = {}) {
  const log = fromContext(req);
  log.debug({ ...fields }, message);
}

function logErrorCtx(req, err, message, fields = {}) {
  const log = fromContext(req);
  log.error({ ...fields, err }, message);
}

module.exports = {
  initLogger,
  attachLogger,
  fromContext,
  logDebugCtx,
  logErrorCtx
};
