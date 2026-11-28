import { z } from "zod";

/**
 * Kết quả trả về thống nhất cho mọi hàm validate
 */
export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; message: string };

/**
 * Chạy Zod schema an toàn và trả về thông báo lỗi đầu tiên dễ hiểu
 */
export function validateSchema<T>(
  schema: z.ZodType<T>,
  data: unknown,
): ValidationResult<T> {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      success: false,
      message: firstIssue?.message || "Dữ liệu đầu vào không hợp lệ",
    };
  }
  return { success: true, data: parsed.data };
}

/**
 * Tạo schema kiểm tra `slug` trong req.params dùng chung giữa các module
 */
export function createSlugParamsSchema(label: string, maxLength = 255) {
  return z.object({
    slug: z
      .string({ required_error: `Vui lòng cung cấp slug của ${label}` })
      .trim()
      .min(1, `Vui lòng cung cấp slug của ${label}`)
      .max(maxLength, `Slug của ${label} không được vượt quá ${maxLength} ký tự`)
      .regex(
        /^[a-z0-9-]+$/,
        `Slug của ${label} chỉ được chứa chữ thường, số và dấu gạch ngang`,
      ),
  });
}

/**
 * Tạo schema số nguyên dương không bắt buộc từ query string (bỏ qua chuỗi rỗng)
 */
export function createOptionalPositiveIntSchema(
  label: string,
  maxValue?: number,
) {
  let numSchema = z
    .number({ invalid_type_error: `${label} phải là số hợp lệ` })
    .int(`${label} phải là số nguyên`)
    .min(1, `${label} phải lớn hơn hoặc bằng 1`);

  if (maxValue !== undefined) {
    numSchema = numSchema.max(maxValue, `${label} tối đa là ${maxValue}`);
  }

  return z.preprocess(
    (val) => (val === "" || val === null ? undefined : val),
    z.coerce.number({ invalid_type_error: `${label} phải là số hợp lệ` }).pipe(numSchema).optional(),
  );
}
