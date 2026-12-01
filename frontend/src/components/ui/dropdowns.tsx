"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { cn } from "@/lib/utils";

export interface DropdownItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items?: DropdownItem[];
  children?: React.ReactNode;
  mode?: "hover" | "click";
  align?: "left" | "right";
  className?: string;
  menuClassName?: string;
}

/**
 * Dropdown dùng lõi headless @headlessui/react (Menu),
 * gắn CSS và màu sắc riêng của trang web.
 */
export function Dropdown({
  trigger,
  items = [],
  children,
  mode = "hover",
  align = "left",
  className,
  menuClassName,
}: DropdownProps) {
  const [hoverOpen, setHoverOpen] = useState(false);
  const hasMenu = items.length > 0 || Boolean(children);

  const panelClass = cn(
    "absolute top-full min-w-[220px] bg-surfaceDark text-textPrimary border border-[var(--header-border)] rounded-b-xl shadow-xl py-2 z-[200] outline-none",
    align === "right" ? "right-0" : "left-0",
    menuClassName,
  );

  const content = (
    <>
      {items.map((item) => (
        <MenuItem key={item.label}>
          {item.href ? (
            <Link
              href={item.href}
              onClick={() => setHoverOpen(false)}
              className="block px-5 py-2.5 text-sm font-medium outline-none data-[focus]:bg-brandClay/10 data-[focus]:text-brandClay transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                item.onClick?.();
                setHoverOpen(false);
              }}
              className="w-full text-left px-5 py-2.5 text-sm font-medium outline-none cursor-pointer data-[focus]:bg-brandClay/10 data-[focus]:text-brandClay transition-colors"
            >
              {item.label}
            </button>
          )}
        </MenuItem>
      ))}
      {children}
    </>
  );

  return (
    <Menu
      as="div"
      onMouseEnter={mode === "hover" ? () => setHoverOpen(true) : undefined}
      onMouseLeave={mode === "hover" ? () => setHoverOpen(false) : undefined}
      className={cn("relative group/dropdown", className)}
    >
      {mode === "click" ? (
        <>
          <MenuButton as="div" className="cursor-pointer">
            {trigger}
          </MenuButton>
          {hasMenu && (
            <MenuItems modal={false} className={panelClass}>
              {content}
            </MenuItems>
          )}
        </>
      ) : (
        <>
          {trigger}
          {hasMenu && hoverOpen && (
            <MenuItems static className={panelClass}>
              {content}
            </MenuItems>
          )}
        </>
      )}
    </Menu>
  );
}
