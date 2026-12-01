"use client";

import * as React from "react";
import {
  Field,
  Input as HeadlessInput,
  Label,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", error, label, id, disabled, ...props }, ref) => {
    return (
      <Field disabled={disabled} className="w-full space-y-1.5">
        {label && (
          <Label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {label}
          </Label>
        )}
        <HeadlessInput
          id={id}
          type={type}
          ref={ref}
          invalid={Boolean(error)}
          className={cn(
            "flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm",
            "placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:border-transparent",
            "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
            "dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500",
            "data-[invalid]:border-red-500 data-[invalid]:focus-visible:ring-red-500",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-500 font-medium">{error}</p>
        )}
      </Field>
    );
  }
);

Input.displayName = "Input";
