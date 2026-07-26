const { createClient } = require("redis");
const client = createClient({
  url: "redis://127.0.0.1:6379",
});
client
  .connect()
  .then(() => console.log("Redis connected"))
  .catch((err) => console.log("Redis error:", err));
module.exports = client;
