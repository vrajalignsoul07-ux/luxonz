"use client";

import { useState } from "react";
import { loginWithPassword, requestLoginOtp, verifyLoginOtp } from "@/lib/api/auth";
import { useAuth } from "@/hooks/useAuth";
import type { AuthMode } from "@/types/auth.types";

const inputCls =
  "h-[44px] w-full rounded-none border border-[#E2DDD2] bg-white px-3.5 text-[14px] text-[#0A173E] placeholder:text-[#A4A8B3] outline-none transition-colors focus:border-[#0A173E]";

const labelCls = "mb-1.5 block font-sans text-[13px] font-medium text-[#0A173E]";

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-[18px]" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-[18px]" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
  );
}

export default function LoginForm({
  mode,
  email,
  setEmail,
  onSwitchMode,
  onError,
  onNotice,
}: {
  mode: "login" | "otp";
  email: string;
  setEmail: (value: string) => void;
  onSwitchMode: (mode: AuthMode) => void;
  onError: (msg: string) => void;
  onNotice: (msg: string) => void;
}) {
  const { setSession } = useAuth();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    onError("");
    onNotice("");
    if (!email.trim() || !password) {
      onError("Please enter your email address and password.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await loginWithPassword({ email: email.trim(), password });
      if (res.user) {
        setSession(res.user, res.token);
        window.location.assign("/profile");
      }
      onNotice(res.message);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    onError("");
    onNotice("");
    if (!email.trim()) {
      onError("Please enter your email address.");
      return;
    }
    setSubmitting(true);
    try {
      if (!otpSent) {
        const res = await requestLoginOtp({ email: email.trim() });
        setOtpSent(true);
        onNotice(res.message);
      } else {
        if (!otpCode.trim()) {
          onError("Please enter the verification code.");
          return;
        }
        const res = await verifyLoginOtp({ email: email.trim(), code: otpCode.trim() });
        if (res.user) {
        setSession(res.user, res.token);
        window.location.assign("/profile");
      }
        onNotice(res.message);
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : "Unable to process OTP request.");
    } finally {
      setSubmitting(false);
    }
  }

  if (mode === "otp") {
    return (
      <form onSubmit={handleOtpSubmit} className="flex flex-1 flex-col pt-4">
        <h3 className="text-center font-serif text-[26px] font-normal text-[#0A173E]">
          Login with OTP
        </h3>
        <p className="mb-7 mt-1.5 text-center text-[13.5px] text-[#6E7485]">
          We&apos;ll send a one-time code to your email.
        </p>

        <div className="mb-5">
          <label htmlFor="auth-otp-email" className={labelCls}>
            Email Address <span className="text-[#C8323A]">*</span>
          </label>
          <input
            id="auth-otp-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className={inputCls}
          />
        </div>

        {otpSent && (
          <div className="mb-5">
            <label htmlFor="auth-otp-code" className={labelCls}>
              Verification Code <span className="text-[#C8323A]">*</span>
            </label>
            <input
              id="auth-otp-code"
              type="text"
              inputMode="numeric"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              placeholder="Enter 6-digit code"
              className={inputCls}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="h-[46px] w-full cursor-pointer rounded-none bg-[#0A173E] font-sans text-[13.5px] font-medium tracking-[0.06em] text-white transition-colors hover:bg-[#13224F] disabled:opacity-60"
        >
          {otpSent ? "Verify & Sign In" : "Send OTP"}
        </button>

        <button
          type="button"
          onClick={() => {
            setOtpSent(false);
            setOtpCode("");
            onSwitchMode("login");
          }}
          className="mt-6 self-center cursor-pointer text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#6E7485] transition-colors hover:text-[#0A173E]"
        >
          ← BACK TO PASSWORD LOGIN
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleLoginSubmit} className="flex flex-1 flex-col">
      <div className="mb-5">
        <label htmlFor="auth-login-email" className={labelCls}>
          Email Address <span className="text-[#C8323A]">*</span>
        </label>
        <input
          id="auth-login-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={inputCls}
        />
      </div>

      <div className="mb-2">
        <label htmlFor="auth-login-password" className={labelCls}>
          Password <span className="text-[#C8323A]">*</span>
        </label>
        <div className="relative">
          <input
            id="auth-login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={`${inputCls} pr-11`}
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#6E7485] hover:text-[#0A173E]"
          >
            <EyeIcon visible={showPassword} />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSwitchMode("forgot")}
        className="mb-7 self-start cursor-pointer text-[13px] text-[#6E7485] transition-colors hover:text-[#0A173E]"
      >
        Forgot Password?
      </button>

      <button
        type="submit"
        disabled={submitting}
        className="h-[46px] w-full cursor-pointer rounded-none bg-[#0A173E] font-sans text-[13.5px] font-medium tracking-[0.06em] text-white transition-colors hover:bg-[#13224F] disabled:opacity-60"
      >
        Sign In
      </button>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#E7E3D8]" />
        <span className="text-[11px] font-medium tracking-[0.12em] text-[#9AA0AE]">OR</span>
        <span className="h-px flex-1 bg-[#E7E3D8]" />
      </div>

      <button
        type="button"
        onClick={() => onSwitchMode("otp")}
        className="flex h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-none border border-[#DCD6C9] bg-white font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A173E] transition-colors hover:border-[#0A173E] hover:bg-[#FBF8F1]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
        LOGIN WITH OTP
      </button>

      <p className="mt-6 text-center text-[13.5px] text-[#6E7485]">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={() => onSwitchMode("signup")}
          className="cursor-pointer font-semibold text-[#8A6A35] underline underline-offset-4 transition-colors hover:text-[#0A173E]"
        >
          Create one
        </button>
      </p>
    </form>
  );
}
