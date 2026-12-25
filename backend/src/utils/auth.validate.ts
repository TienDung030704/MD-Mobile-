import { z } from "zod";
import { validateSchema } from "./validate.util.js";

const vnPhoneRegex = /^(0|\+84)[0-9]{9,10}$/;

/**
 * Schema kiểm tra dữ liệu đăng ký tài khoản (POST /api/auth/register)
 */
export const registerBodySchema = z.object({
  name: z
    .string({ required_error: "Vui lòng nhập họ và tên" })
    .trim()
    .min(2, "Họ và tên cần tối thiểu 2 ký tự")
    .max(100, "Họ và tên tối đa 100 ký tự"),
  phoneNumber: z
    .string({ required_error: "Vui lòng nhập số điện thoại" })
    .trim()
    .transform((val) => val.replace(/\s+/g, ""))
    .refine(
      (val) => vnPhoneRegex.test(val),
      "Số điện thoại không hợp lệ (cần 10 chữ số)",
    ),
  email: z
    .string({ required_error: "Vui lòng nhập email" })
    .trim()
    .toLowerCase()
    .email("Email không hợp lệ"),
  password: z
    .string({ required_error: "Vui lòng nhập mật khẩu" })
    .min(6, "Mật khẩu cần tối thiểu 6 ký tự")
    .max(100, "Mật khẩu tối đa 100 ký tự"),
});

export type RegisterBody = z.infer<typeof registerBodySchema>;

/**
 * Validate body của API đăng ký tài khoản
 */
export function validateRegisterBody(body: unknown) {
  return validateSchema(registerBodySchema, body);
}

/**
 * Schema kiểm tra dữ liệu đăng nhập (POST /api/auth/login)
 */
export const loginBodySchema = z.object({
  phoneNumber: z
    .string({ required_error: "Vui lòng nhập số điện thoại" })
    .trim()
    .transform((val) => val.replace(/\s+/g, ""))
    .refine(
      (val) => vnPhoneRegex.test(val),
      "Số điện thoại không hợp lệ (cần 10 chữ số)",
    ),
  password: z
    .string({ required_error: "Vui lòng nhập mật khẩu" })
    .min(6, "Mật khẩu cần tối thiểu 6 ký tự")
    .max(100, "Mật khẩu tối đa 100 ký tự"),
});

export type LoginBody = z.infer<typeof loginBodySchema>;

/**
 * Validate body của API đăng nhập
 */
export function validateLoginBody(body: unknown) {
  return validateSchema(loginBodySchema, body);
}
