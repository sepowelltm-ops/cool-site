export default function handler(req, res) {
  const EXECUTOR_KEY = process.env.XTOR_HUB
  const incomingKey = req.headers["xtor-hub"]

  if (!incomingKey || incomingKey !== EXECUTOR_KEY) {
    res.status(403).send("-- access denied")
    return
  }

  // REAL SCRIPT (ONLY SENT TO VALID EXECUTOR)
  const luaScript = `
loadstring(game:HttpGet("https://pastebin.com/raw/gjtMDCU1"))()
`

  res.setHeader("Content-Type", "text/plain")
  res.status(200).send(luaScript)
}
