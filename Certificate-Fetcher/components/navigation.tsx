"use client";

import Image from "next/image";
import { Lock, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  isAdmin: boolean;
  onAdminClick: () => void;
  onLogout: () => void;
}

export function Navigation({ isAdmin, onAdminClick, onLogout }: NavigationProps) {
  return (
    <nav className="w-full border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/images/igrow-logo.png"
            alt="IGROW Logo"
            width={48}
            height={48}
            className="h-12 w-auto"
            priority
          />
          {isAdmin && (
            <span className="hidden text-lg font-semibold text-foreground sm:inline">
              Admin Portal
            </span>
          )}
        </div>
        {isAdmin ? (
          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            className="gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={onAdminClick}
            className="gap-2"
          >
            <Lock className="h-4 w-4" />
            <span className="hidden sm:inline">Admin</span>
          </Button>
        )}
      </div>
    </nav>
  );
}
