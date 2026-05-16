import bcrypt from "bcryptjs"
import prisma from "../../config/db"
import { RegisterInput, LoginInput } from "./auth.schema"
import { AppError } from "../../core/errors/AppError"
import { signToken } from "../../shared/utils/jwt"

export class AuthService {
  async register(data: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    })

    if (existingUser) {
      throw new AppError("User already exists", 400)
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        profile: {
          create: {
            firstName: data.firstName,
            lastName: data.lastName,
          },
        },
      },
      include: {
        profile: true,
      },
    })

    const token = signToken({ id: user.id, email: user.email, role: user.role })

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        profile: user.profile,
      },
      token,
    }
  }

  async login(data: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
      include: { profile: true },
    })

    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new AppError("Invalid email or password", 401)
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role })

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        profile: user.profile,
      },
      token,
    }
  }
}
