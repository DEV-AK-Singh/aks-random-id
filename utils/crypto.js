const crypto = require("crypto");

// 8-character random ID
function generateShortId() {
  return crypto.randomBytes(4).toString("hex");
}

// UUID-like
function generateUuid() {
  return crypto.randomUUID ? crypto.randomUUID() : uuidFallback();
}

function uuidFallback() {
  // When crypto.randomUUID is not available
  return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
    (c ^ crypto.randomBytes(1)[0] & 15 >> c / 4).toString(16)
  );
}

module.exports = {
  generateShortId,
  generateUuid,
};
