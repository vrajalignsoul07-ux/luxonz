"use client";

import { useState } from "react";
import { requestPasswordReset } from "@/lib/api/auth";
import type { AuthMode } from "@/types/auth.types";

const inputCls =
  "h-[44px] w-full rounded-none border border-[#E2DDD2] bg-white px-3.5 text-[14px] text-[#0A173E] placeholder:text-[#A4A8B3] outline-none transition-colors focus:border-[#0A173E]";

const labelCls = "mb-1.5 block font-sans text-[13px] font-medium text-[#0A173E]";

export default function ForgotPassword({
  email,
  setEmail,
  onSwitchMode,
  onError,
  onNotice,
}: {
  email: string;
  setEmail: (value: string) => void;
  onSwitchMode: (mode: AuthMode) => void;
  onError: (msg: string) => void;
  onNotice: (msg: string) => void;
}) {
  const [submitting, setSubmitting] = useState(false);

  async function handleForgotSubmit(e: React.FormEvent) {
    e.preventDefault();
    onError("");
    onNotice("");
    if (!email.trim()) {
      onError("Please enter your email address.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await requestPasswordReset({ email: email.trim() });
      onNotice(res.message);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Unable to send reset code.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleForgotSubmit} className="flex flex-1 flex-col justify-center py-6">
      <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-[#FBF8F1] text-[#8A6A35]">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M12 11v5m0-8h.01" />
        </svg>
      </div>
      <h2 className="text-center font-serif text-[28px] font-normal text-[#0A173E]">
        Forgot Password
      </h2>
      <p className="mx-auto mb-7 mt-2 max-w-[320px] text-center text-[13.5px] leading-relaxed text-[#6E7485]">
        Enter your email address and we will send you a verification code to reset your password.
      </p>

      <div className="mb-6">
        <label htmlFor="auth-forgot-email" className={labelCls}>
          Email Address <span className="text-[#C8323A]">*</span>
        </label>
        <input
          id="auth-forgot-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={inputCls}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="h-[46px] w-full cursor-pointer rounded-none bg-[#0A173E] font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#13224F] disabled:opacity-60"
      >
        SEND RESET CODE
      </button>

      <button
        type="button"
        onClick={() => onSwitchMode("login")}
        className="mt-6 self-center cursor-pointer text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#6E7485] transition-colors hover:text-[#0A173E]"
      >
        BACK TO LOGIN
      </button>
    </form>
  );
}
