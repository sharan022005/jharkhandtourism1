const { exec } = require("child_process")
const path = require("path")

console.log("Creating database indexes...")

exec("node " + path.join(__dirname, "create-indexes.js"), (error, stdout, stderr) => {
  if (error) {
    console.error("Error:", error)
    return
  }
  console.log(stdout)
  if (stderr) {
    console.error("Stderr:", stderr)
  }
})
