"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import Image from "next/image";
import logo from "@/assets/logo.jpg";
import { useTranslation } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/companies", label: "Companies" },
  { to: "/jobs", label: "Free Jobs Alert" },
  { to: "/govt-jobs", label: "Govt Job Alerts" },
  { to: "/career-guidance", label: "Career Guidance" },
] as const;

const NAV_KEYS: Record<string, string> = {
  "/": "nav.home",
  "/about": "nav.aboutUs",
  "/companies": "nav.companies",
  "/jobs": "nav.freeJobsAlert",
  "/govt-jobs": "nav.govtJobAlerts",
  "/career-guidance": "nav.careerGuidance",
};

export function Navbar() {
  const { user, role, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t, currentLanguage } = useTranslation();
  const isHindi = currentLanguage === "hi";
  const isTelugu = currentLanguage === "te";
  const isLongLang = currentLanguage !== "en" && !isHindi;

  const navLinkFontSize = (isHindi || isTelugu)
    ? "text-[13.5px] xl:text-[16.5px] 2xl:text-[19px]"
    : isLongLang
    ? "text-[12px] xl:text-[13.5px] 2xl:text-[16px]"
    : "text-[13px] xl:text-[15.5px] 2xl:text-[18px]";

  const buttonFontSize = (isHindi || isTelugu)
    ? "text-[13px] xl:text-[15.5px] 2xl:text-[17.5px]"
    : isLongLang
    ? "text-[11.5px] xl:text-[13px] 2xl:text-[14.5px] px-2"
    : "text-[12.5px] xl:text-[14.5px] 2xl:text-[16.5px]";

  const navLinkGap = "xl:gap-[15px] 2xl:gap-[15px]";

  const navLinkGapParent = "xl:gap-[50px] 2xl:gap-[50px]";

  return (
    <header className="sticky top-0 z-40 border-b-[10px] border-white bg-white text-foreground shadow-sm rounded-b-lg transition-all duration-300">
      <div
        className={`mx-auto flex h-16 w-full items-center justify-between xl:justify-start ${navLinkGapParent} ${isLongLang ? "pl-1.5 pr-1 lg:pl-3 lg:pr-2 xl:pl-4 xl:pr-2" : "pl-4 pr-2 xl:pl-4 xl:pr-2 2xl:pl-8 2xl:pr-4"}`}
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-xl font-extrabold text-foreground flex-shrink-0"
        >
          <Image
            src={logo}
            alt="My Job Campus logo"
            width={160}
            height={160}
            className={`object-contain mt-[50px] h-auto ${isLongLang ? "w-[110px] xl:w-[120px] 2xl:w-[135px]" : "w-[120px] xl:w-[130px] 2xl:w-[160px]"}`}
            priority
          />
        </Link>

        <nav
          className={`hidden items-center ${isLongLang ? "gap-1" : "gap-1.5"} ${navLinkGap} xl:flex ${currentLanguage === "en" ? "translate-y-[3px]" : "translate-y-0"} min-w-0 flex-shrink xl:mx-auto`}
        >
          {NAV.map((n) => {
            const active =
              (n.to as string) === "/"
                ? pathname === "/"
                : pathname === n.to || ((n.to as string) !== "/" && pathname.startsWith(n.to));
            return (
              <Link
                key={n.to}
                href={n.to}
                prefetch={true}
                className={`font-medium transition-all duration-200 hover:text-primary hover:translate-y-[-1px] hover:scale-105 whitespace-nowrap ${navLinkFontSize} ${active ? "text-primary font-semibold border-b-2 border-primary pb-0.5" : "text-foreground/80 border-b-2 border-transparent pb-0.5"}`}
              >
                {t(NAV_KEYS[n.to])}
              </Link>
            );
          })}
          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-1 font-medium text-foreground/80 transition-all duration-200 hover:text-primary hover:translate-y-[-1px] cursor-pointer whitespace-nowrap ${navLinkFontSize}`}
            >
              {t("nav.resources")} <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="rounded-xl border border-border shadow-lg">
              <DropdownMenuItem asChild>
                <Link href="/privacy" className="cursor-pointer w-full block">
                  {t("nav.privacyPolicy")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/terms" className="cursor-pointer w-full block">
                  {t("nav.termsConditions")}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            href="/contact"
            className={`font-medium transition-all duration-200 hover:text-primary hover:translate-y-[-1px] whitespace-nowrap ${navLinkFontSize} ${pathname === "/contact" ? "text-primary font-semibold border-b-2 border-primary pb-0.5" : "text-foreground/80 border-b-2 border-transparent pb-0.5"}`}
          >
            {t("nav.contactUs")}
          </Link>
        </nav>

        <div
          className={`hidden items-center ${isLongLang ? "gap-1 xl:gap-1.5 2xl:gap-2" : "gap-1.5 xl:gap-2 2xl:gap-4"} xl:flex xl:ml-auto flex-shrink-0`}
        >
          <LanguageSwitcher className={buttonFontSize} />
          {user ? (
            <>
              <Link href={role === "admin" ? "/admin" : "/seeker"} prefetch={true}>
                <Button
                  variant="outline"
                  size="sm"
                  className={`rounded-full shadow-sm hover:shadow-md transition-all duration-300 h-8 px-3 2xl:h-10 2xl:px-4 ${buttonFontSize}`}
                >
                  {t("nav.dashboard")}
                </Button>
              </Link>
              <Button
                onClick={signOut}
                variant="ghost"
                size="sm"
                className={`rounded-full hover:bg-muted/80 h-8 px-3 2xl:h-10 2xl:px-4 ${buttonFontSize}`}
              >
                {t("nav.signOut")}
              </Button>
            </>
          ) : (
            <Link href="/auth/login">
              <Button
                size="sm"
                className={`rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer h-8 px-3.5 2xl:h-10 2xl:px-6 ${buttonFontSize}`}
              >
                {t("nav.signIn")}
              </Button>
            </Link>
          )}
        </div>

        <button className="xl:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center animate-fade-in z-50">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 text-foreground"
            aria-label="Close Menu"
          >
            <X className="h-6 w-6" />
          </button>
          <nav className="flex flex-col gap-4 items-center animate-fade-in-up">
            <div className="mb-4">
              <LanguageSwitcher />
            </div>
            {NAV.map((n) => (
              <Link
                key={n.to}
                href={n.to}
                onClick={() => setOpen(false)}
                className="text-lg font-medium text-foreground hover:text-primary transition-colors"
              >
                {t(NAV_KEYS[n.to])}
              </Link>
            ))}
            <Link
              href="/privacy"
              onClick={() => setOpen(false)}
              className="text-lg font-medium text-foreground hover:text-primary transition-colors"
            >
              {t("nav.privacyPolicy")}
            </Link>
            <Link
              href="/terms"
              onClick={() => setOpen(false)}
              className="text-lg font-medium text-foreground hover:text-primary transition-colors"
            >
              {t("nav.termsConditions")}
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="text-lg font-medium text-foreground hover:text-primary transition-colors"
            >
              {t("nav.contactUs")}
            </Link>
            {user ? (
              <>
                <Link
                  href={role === "admin" ? "/admin" : "/seeker"}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  {t("nav.dashboard")}
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setOpen(false);
                  }}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  {t("nav.signOut")}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  {t("nav.signIn")}
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
