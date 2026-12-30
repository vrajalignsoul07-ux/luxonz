"use client";

import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { AuthMode } from "@/types/auth.types";
import ForgotPassword from "./ForgotPassword";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

function AuthModalDialog({
  onClose,
  initialMode = "login",
}: {
  onClose: () => void;
  initialMode?: AuthMode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  function onSuccess() {
    onClose();
    if (pathname !== "/checkout") router.push("/profile");
  }

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function switchMode(next: AuthMode) {
    setMode(next);
    setError("");
    setNotice("");
  }

  const showTabs = mode !== "forgot";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Account access"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
    >
      <div className="relative grid max-h-[90dvh] w-full max-w-[940px] grid-cols-1 overflow-hidden rounded-none bg-white shadow-2xl md:min-h-[600px] md:grid-cols-2">
        {/* Left Full-Bleed Image Column */}
        <div className="relative hidden bg-[#1A1D24] md:block">
          <Image
            src="/images/collections/engagement-rings.jpg"
            alt="Luxonz diamond engagement ring"
            fill
            sizes="470px"
            className="object-cover object-center"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A173E]/35 via-transparent to-transparent" />
        </div>

        {/* Right Form Column */}
        <div className="relative flex max-h-[90dvh] flex-col overflow-y-auto bg-white px-5 py-9 sm:px-12 sm:py-12">
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 grid size-9 cursor-pointer place-items-center text-[#0A173E] transition-opacity hover:opacity-65"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Tabs */}
          {showTabs && (
            <div className="mb-8 flex items-center gap-7 border-b border-[#E7E3D8]">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className={`relative -mb-px cursor-pointer pb-3 font-serif text-[18px] transition-colors ${
                  mode === "login" || mode === "otp"
                    ? "border-b-2 border-[#0A173E] font-medium text-[#0A173E]"
                    : "border-b-2 border-transparent text-[#8D93A0] hover:text-[#0A173E]"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={`relative -mb-px cursor-pointer pb-3 font-serif text-[18px] transition-colors ${
                  mode === "signup"
                    ? "border-b-2 border-[#0A173E] font-medium text-[#0A173E]"
                    : "border-b-2 border-transparent text-[#8D93A0] hover:text-[#0A173E]"
                }`}
              >
                Create An Account
              </button>
            </div>
          )}

          {/* Feedback messages */}
          {error && (
            <p role="alert" className="mb-4 border border-[#C8323A]/30 bg-[#FEF2F2] px-3.5 py-2.5 text-[13px] text-[#B42318]">
              {error}
            </p>
          )}
          {notice && (
            <p className="mb-4 border border-[#8A6A35]/30 bg-[#FBF8F1] px-3.5 py-2.5 text-[13px] text-[#0A173E]">
              {notice}
            </p>
          )}

          {(mode === "login" || mode === "otp") && (
            <LoginForm
              onSuccess={onSuccess}
              mode={mode}
              email={email}
              setEmail={setEmail}
              onSwitchMode={switchMode}
              onError={setError}
              onNotice={setNotice}
            />
          )}

          {mode === "signup" && (
            <RegisterForm
              onSuccess={onSuccess}
              email={email}
              setEmail={setEmail}
              onSwitchMode={switchMode}
              onError={setError}
              onNotice={setNotice}
            />
          )}

          {mode === "forgot" && (
            <ForgotPassword
              email={email}
              setEmail={setEmail}
              onSwitchMode={switchMode}
              onError={setError}
              onNotice={setNotice}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuthModal({
  open,
  onClose,
  initialMode = "login",
}: {
  open: boolean;
  onClose: () => void;
  initialMode?: AuthMode;
}) {
  if (!open) return null;
  return <AuthModalDialog onClose={onClose} initialMode={initialMode} />;
}
