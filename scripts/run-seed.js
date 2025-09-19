const { exec } = require("child_process")
const path = require("path")

console.log("Seeding database with sample data...")

exec("node " + path.join(__dirname, "seed-database.js"), (error, stdout, stderr) => {
  if (error) {
    console.error("Error:", error)
    return
  }
  console.log(stdout)
  if (stderr) {
    console.error("Stderr:", stderr)
  }
})
