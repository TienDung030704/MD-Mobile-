"use client";

import React from "react";
import { Toaster, toast } from "react-hot-toast";

/**
 * Hiển thị thông báo Toast mặc định của thư viện react-hot-toast
 */
export function showToast(
  title: string,
  subtitle?: string,
  type: "success" | "error" | "info" = "success",
) {
  const message = subtitle ? `${title} — ${subtitle}` : title;

  if (type === "error") {
    toast.error(message);
  } else if (type === "info") {
    toast(message);
  } else {
    toast.success(message);
  }
}

export function ToastBox() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        success: {
          style: {
            background: "#16a34a",
            color: "#ffffff",
          },
          iconTheme: {
            primary: "#ffffff",
            secondary: "#16a34a",
          },
        },
        error: {
          style: {
            background: "#dc2626",
            color: "#ffffff",
          },
          iconTheme: {
            primary: "#ffffff",
            secondary: "#dc2626",
          },
        },
      }}
    />
  );
}
