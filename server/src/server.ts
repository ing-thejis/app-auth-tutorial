import app from "./app"
import dotenv from "dotenv"
import prisma from "./config/db"

dotenv.config()

const port = process.env.PORT || 4000

async function bootstrap() {
  try {
    await prisma.$connect()
    console.log("✅ Database connected successfully")

    app.listen(port, () => {
      console.log(`🚀 Server is running at http://localhost:${port}`)
    })
  } catch (error) {
    console.error("❌ Failed to start server:", error)
    process.exit(1)
  }
}

bootstrap()
