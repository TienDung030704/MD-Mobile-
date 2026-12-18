"use client";

import * as React from "react";
import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { setUser } from "@/store/slices/authSlice";
import { getCurrentUserAction } from "@/actions/auth.action";

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Root Client Providers Wrapper
 * Cung cấp Redux Store và tự khôi phục phiên đăng nhập từ Cookie khi tải lại trang
 */
export function Providers({ children }: ProvidersProps) {
  useEffect(() => {
    getCurrentUserAction().then((user) => {
      if (user) {
        store.dispatch(setUser(user));
      }
    });
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
