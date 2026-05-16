"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/lib/brand";
import { mainNavItems, settingsNavItem } from "@/lib/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex flex-col gap-0.5 px-2 py-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
            {brand.productLabel}
          </span>
          <span className="text-base font-semibold text-sidebar-foreground">
            {brand.name}
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Modules</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    render={
                      <Link
                        href={item.disabled ? "#" : item.href}
                        aria-disabled={item.disabled}
                        onClick={
                          item.disabled
                            ? (event) => event.preventDefault()
                            : undefined
                        }
                      />
                    }
                    isActive={pathname === item.href}
                    disabled={item.disabled}
                    tooltip={item.title}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={
                <Link
                  href={
                    settingsNavItem.disabled ? "#" : settingsNavItem.href
                  }
                  aria-disabled={settingsNavItem.disabled}
                  onClick={
                    settingsNavItem.disabled
                      ? (event) => event.preventDefault()
                      : undefined
                  }
                />
              }
              isActive={pathname === settingsNavItem.href}
              disabled={settingsNavItem.disabled}
              tooltip={settingsNavItem.title}
            >
              <settingsNavItem.icon />
              <span>{settingsNavItem.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
