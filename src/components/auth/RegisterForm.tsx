"use client";

import { validEmail, validPhone, passwordError } from "@/lib/accountValidation";
import { useState } from "react";
import { hasAuthApi, registerAccount } from "@/lib/api/auth";
import { useAuth } from "@/hooks/useAuth";
import type { AuthMode } from "@/types/auth.types";

const COUNTRY_CODES = [
  { code: "+91", label: "IN +91", name: "India" },
  { code: "+1", label: "US +1", name: "United States" },
  { code: "+44", label: "UK +44", name: "United Kingdom" },
  { code: "+971", label: "AE +971", name: "United Arab Emirates" },
  { code: "+61", label: "AU +61", name: "Australia" },
];

const SIGNUP_STEPS = ["Identity", "Security", "Profile", "Verify"] as const;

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

export default function RegisterForm({
  email,
  setEmail,
  onSwitchMode,
  onError,
  onNotice,
  onSuccess,
}: {
  email: string;
  setEmail: (value: string) => void;
  onSwitchMode: (mode: AuthMode) => void;
  onError: (msg: string) => void;
  onNotice: (msg: string) => void;
  onSuccess: () => void;
}) {
  const { setSession } = useAuth();
  const [step, setStep] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [relationshipStatus, setRelationshipStatus] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(""));
  const otpCode = otpDigits.join("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSignupNext(e: React.FormEvent) {
    e.preventDefault();
    onError("");
    onNotice("");

    if (step === 0) {
      if (!firstName.trim() || !lastName.trim() || !email.trim()) {
        onError("Please fill in your first name, last name, and email address.");
        return;
      }
      if (!validEmail(email)) return onError("Enter a valid email address.");
      if (phone.trim() && (!validPhone(countryCode + " " + phone.trim()) || phone.replace(/\D/g, "").length < 7)) {
        return onError("Enter a valid phone number for the selected country.");
      }
      setStep(1);
      return;
    }
    if (step === 1) {
      const error = passwordError(password);
      if (error) return onError(error);
      if (password !== confirmPassword) {
        onError("Passwords do not match.");
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!dateOfBirth || !gender || !relationshipStatus) {
        onError("Please complete your birth date, gender, and status.");
        return;
      }
      if (!acceptedTerms) {
        onError("Please agree to the Terms of Service and Privacy Policy.");
        return;
      }
      setStep(3);
      return;
    }
    if (!/^\d{6}$/.test(otpCode)) {
      onError("Please enter the 6-digit verification code.");
      return;
    }
    if (!hasAuthApi && otpCode !== "123456") {
      onError("Use the browser preview code shown above: 123456.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await registerAccount({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim() ? `${countryCode} ${phone.trim()}` : undefined,
        password,
        dateOfBirth,
        gender,
        relationshipStatus,
        acceptedTerms,
        verificationCode: otpCode.trim(),
      });
      if (res.user) {
        setSession(res.user, res.token);
        onSuccess();
      }
      onNotice(res.message);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Unable to create account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSignupNext} className="flex flex-1 flex-col">
      {/* 4-Step Progress Bar */}
      <div className="mb-7 flex items-center justify-between gap-1 sm:gap-2">
        {SIGNUP_STEPS.map((label, idx) => {
          const isActive = idx === step;
          const isDone = idx < step;
          return (
            <div key={label} className="flex flex-1 items-center gap-2 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`grid size-7 place-items-center rounded-full text-[12px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[#0A173E] text-white"
                      : isDone
                        ? "bg-[#8A6A35] text-white"
                        : "border border-[#DCD6C9] bg-white text-[#8D93A0]"
                  }`}
                >
                  {isDone ? "✓" : idx + 1}
                </span>
                <span
                  className={`text-[10px] font-medium sm:text-[11px] ${
                    isActive ? "text-[#0A173E]" : "text-[#8D93A0]"
                  }`}
                >
                  {label}
                </span>
              </div>
              {idx < SIGNUP_STEPS.length - 1 && (
                <span
                  className={`mb-5 h-px flex-1 ${
                    isDone ? "bg-[#8A6A35]" : "bg-[#E7E3D8]"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Step 1: Identity */}
      {step === 0 && (
        <>
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="auth-first-name" className={labelCls}>
                First Name <span className="text-[#C8323A]">*</span>
              </label>
              <input
                id="auth-first-name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="auth-last-name" className={labelCls}>
                Last Name <span className="text-[#C8323A]">*</span>
              </label>
              <input
                id="auth-last-name"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className={inputCls}
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="auth-signup-email" className={labelCls}>
              Email Address <span className="text-[#C8323A]">*</span>
            </label>
            <input
              id="auth-signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className={inputCls}
            />
          </div>

          <div className="mb-6">
            <label htmlFor="auth-phone" className={labelCls}>
              Phone Number <span className="font-normal text-[#8D93A0]">(optional)</span>
            </label>
            <div className="flex">
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="h-[44px] shrink-0 rounded-none border border-r-0 border-[#E2DDD2] bg-[#FBF8F1] px-2.5 text-[13px] text-[#0A173E] outline-none focus:border-[#0A173E]"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.name} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                id="auth-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                className={inputCls}
              />
            </div>
          </div>
        </>
      )}

      {/* Step 2: Security */}
      {step === 1 && (
        <>
          <div className="mb-4">
            <label htmlFor="auth-signup-password" className={labelCls}>
              Password <span className="text-[#C8323A]">*</span>
            </label>
            <div className="relative">
              <input
                id="auth-signup-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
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

          <div className="mb-6">
            <label htmlFor="auth-signup-confirm" className={labelCls}>
              Confirm Password <span className="text-[#C8323A]">*</span>
            </label>
            <div className="relative">
              <input
                id="auth-signup-confirm"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={`${inputCls} pr-11`}
              />
              <button
                type="button"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#6E7485] hover:text-[#0A173E]"
              >
                <EyeIcon visible={showConfirmPassword} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Step 3: Profile */}
      {step === 2 && (
        <>
          <div className="mb-4">
            <label htmlFor="auth-birth-date" className={labelCls}>
              Birth Date <span className="text-[#C8323A]">*</span>
            </label>
            <input
              id="auth-birth-date"
              type="date"
              required
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className={inputCls}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="auth-gender" className={labelCls}>
              Gender <span className="text-[#C8323A]">*</span>
            </label>
            <select
              id="auth-gender"
              required
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className={inputCls}
            >
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <div className="mb-5">
            <label htmlFor="auth-relationship-status" className={labelCls}>
              Status <span className="text-[#C8323A]">*</span>
            </label>
            <select
              id="auth-relationship-status"
              required
              value={relationshipStatus}
              onChange={(e) => setRelationshipStatus(e.target.value)}
              className={inputCls}
            >
              <option value="">Select Status</option>
              <option value="Single">Single</option>
              <option value="In a relationship">In a relationship</option>
              <option value="Married">Married</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <label className="mb-6 flex cursor-pointer items-start gap-2.5 text-[13px] leading-5 text-[#8D93A0]">
            <input
              type="checkbox"
              required
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 size-4 shrink-0 accent-[#392e2b]"
            />
            <span>
              I agree to the Terms of Service and{" "}
              <a href="/pages/privacy-policy" target="_blank" rel="noreferrer" className="underline underline-offset-2">Privacy Policy</a>.
            </span>
          </label>
        </>
      )}

      {/* Step 4: Verify */}
      {step === 3 && (
        <div className="mb-6">
          <h2 className="mb-2 text-center font-serif text-[22px] font-medium text-[#392e2b]">Verify Your Email</h2>
          <p className="mb-8 text-center text-[13.5px] leading-relaxed text-[#8D93A0]">
            Enter the 6-digit verification code for{" "}
            <strong className="font-semibold text-[#0A173E]">{email}</strong>.
          </p>
          {!hasAuthApi && <p className="mb-5 text-center text-[12px] text-[#8A6A35]">Browser preview code: <strong>123456</strong></p>}
          <label className={labelCls}>Verification Code <span className="text-[#C8323A]">*</span></label>
          <div className="relative mx-auto flex w-fit justify-center gap-2" role="group" aria-label="Six digit verification code">
            {otpDigits.map((digit, index) => (
              <span
                key={index}
                aria-hidden="true"
                className={`grid size-11 place-items-center border bg-white text-[18px] text-[#0A173E] sm:size-[46px] ${index === otpCode.length && otpCode.length < 6 ? "border-[#392e2b]" : "border-[#E2DDD2]"}`}
              >
                {digit}
              </span>
            ))}
            <input
              aria-label="Six digit verification code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]*"
              maxLength={6}
              value={otpCode}
              onChange={(event) => {
                const digits = event.target.value.replace(/\D/g, "").slice(0, 6).split("");
                setOtpDigits(Array.from({ length: 6 }, (_, index) => digits[index] ?? ""));
              }}
              className="absolute inset-0 h-full w-full cursor-text opacity-0"
            />
          </div>
          <p className="mt-7 text-center text-[13px] text-[#8D93A0]">Didn&apos;t receive a code? <button type="button" onClick={() => setOtpDigits(Array(6).fill(""))} className="font-semibold text-[#392e2b] underline underline-offset-2">Resend</button></p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={() => {
              onError("");
              setStep((prev) => prev - 1);
            }}
            className="h-[46px] cursor-pointer rounded-none border border-[#DCD6C9] bg-white px-5 font-sans text-[13px] font-medium text-[#0A173E] transition-colors hover:border-[#0A173E]"
          >
            Back
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="h-[46px] flex-1 cursor-pointer rounded-none bg-[#0A173E] font-sans text-[13.5px] font-medium tracking-[0.06em] text-white transition-colors hover:bg-[#13224F] disabled:opacity-60"
        >
          {step < SIGNUP_STEPS.length - 1 ? "Next" : "Verify & Continue"}
        </button>
      </div>

      <p className="mt-6 text-center text-[13.5px] text-[#6E7485]">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => onSwitchMode("login")}
          className="cursor-pointer font-semibold text-[#8A6A35] underline underline-offset-4 transition-colors hover:text-[#0A173E]"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
