const { exec } = require("child_process")
const path = require("path")

console.log("Setting up Jharkhand Tourism Database...")

// Run create indexes script
exec("node " + path.join(__dirname, "create-indexes.js"), (error, stdout, stderr) => {
  if (error) {
    console.error("Error creating indexes:", error)
    return
  }
  console.log(stdout)

  // Run seed database script after indexes are created
  exec("node " + path.join(__dirname, "seed-database.js"), (error, stdout, stderr) => {
    if (error) {
      console.error("Error seeding database:", error)
      return
    }
    console.log(stdout)
    console.log("Database setup completed successfully!")
  })
})
