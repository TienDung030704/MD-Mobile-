import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";
import jwtConfig from "../config/jwt.js";
import type { RegisterBody } from "../utils/auth.validate.js";
import type { TokenPayload } from "../types/index.js";

class AuthService {
  // Tạo Access Token (hạn dùng lấy từ jwtConfig)
  createAccessToken(payload: TokenPayload) {
    return jwt.sign(payload, jwtConfig.accessSecret, {
      expiresIn: jwtConfig.accessExpiresIn as jwt.SignOptions["expiresIn"],
    });
  }

  // Tạo Refresh Token (hạn dùng lấy từ jwtConfig)
  createRefreshToken(payload: TokenPayload) {
    return jwt.sign(payload, jwtConfig.refreshSecret, {
      expiresIn: jwtConfig.refreshExpiresIn as jwt.SignOptions["expiresIn"],
    });
  }

  async register(data: RegisterBody) {
    // Bước 1: Bóc tách dữ liệu từ data
    const { name, phoneNumber, email, password } = data;

    // Bước 2: Kiểm tra trùng Email hoặc Số điện thoại
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { phoneNumber }],
      },
    });

    if (existingUser) {
      return {
        success: false,
        message: "Email hoặc số điện thoại đã được đăng ký sử dụng",
      };
    }

    // Bước 3: Mã hóa mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    // Bước 4: Tạo người dùng mới trong MySQL (không trả về cột password)
    const user = await prisma.user.create({
      data: {
        name,
        phoneNumber,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phoneNumber: true,
        avatarUrl: true,
        role: true,
        status: true,
        createdAt: true,
      },
    });

    // Bước 5: Tạo accessToken & refreshToken và trả về kết quả
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = this.createAccessToken(payload);
    const refreshToken = this.createRefreshToken(payload);

    if (user && accessToken && refreshToken) {
      return {
        success: true,
        message: "Đăng ký tài khoản thành công!",
        data: {
          user,
          accessToken,
          refreshToken,
        },
      };
    } else {
      return {
        success: false,
        message: "Không thể tạo tài khoản, vui lòng thử lại",
      };
    }
  }

  // Lấy thông tin người dùng hiện tại theo userId từ token đã giải mã
  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phoneNumber: true,
        avatarUrl: true,
        role: true,
        status: true,
        createdAt: true,
      },
    });

    if (user) {
      return {
        success: true,
        data: user,
      };
    } else {
      return {
        success: false,
        message: "Không tìm thấy người dùng",
      };
    }
  }
}

export default new AuthService();
