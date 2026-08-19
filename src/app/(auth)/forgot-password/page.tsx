"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowLeft, KeyRound, Mail } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/config/site";
import {
  forgotPasswordSchema,
  ForgotPasswordInput,
  otpSchema,
  OtpInput,
} from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [userEmail, setUserEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // OTP 6 input refs
  const [otpValues, setOtpValues] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Step 1 Form
  const {
    register: registerEmail,
    handleSubmit: handleSubmitEmail,
    formState: { errors: emailErrors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  // Step 2 Form
  const {
    setValue: setOtpFormValue,
    handleSubmit: handleSubmitOtp,
    formState: { errors: otpErrors },
    setError: setOtpError,
  } = useForm<OtpInput>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  // Handle Step 1 Email Submit
  const onEmailSubmit = async (data: ForgotPasswordInput) => {
    setIsLoading(true);
    setUserEmail(data.email);
    // Simulate API sending OTP
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep("otp");
    toast.success(`6-digit code sent to ${data.email}`);
  };

  // Handle OTP Input Change & Auto-Focus
  const handleOtpChange = (index: number, value: string) => {
    const char = value.slice(-1);
    if (char && !/^\d$/.test(char)) return; // Only numbers allowed

    const newValues = [...otpValues];
    newValues[index] = char;
    setOtpValues(newValues);

    const fullOtp = newValues.join("");
    setOtpFormValue("otp", fullOtp, { shouldValidate: fullOtp.length === 6 });

    // Focus next input box
    if (char && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle Keydown (Backspace navigation)
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle Paste (Auto-fill 6 digits)
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").trim().slice(0, 6);
    if (/^\d{1,6}$/.test(pasted)) {
      const digits = pasted.split("");
      const newValues = ["", "", "", "", "", ""];
      digits.forEach((d, i) => (newValues[i] = d));
      setOtpValues(newValues);

      const fullOtp = newValues.join("");
      setOtpFormValue("otp", fullOtp, { shouldValidate: fullOtp.length === 6 });

      const nextFocus = Math.min(digits.length, 5);
      inputRefs.current[nextFocus]?.focus();
    }
  };

  // Handle Step 2 OTP Submit
  const onOtpSubmit = async (data: OtpInput) => {
    setIsLoading(true);
    console.log("Verifying OTP:", data.otp);
    // Simulate OTP verification
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast.success("Code verified successfully! Proceeding to change password...");
    router.push("/reset-password");
  };

  // Resend OTP Code
  const handleResendOtp = () => {
    toast.success(`New 6-digit code sent to ${userEmail}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Brand Logo & Heading Stack */}
        <div className="flex flex-col items-center text-center space-y-4">
          <Link href="/" className="inline-flex items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-200">
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
          </Link>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {siteConfig.name}
            </h1>
            <h2 className="text-xl font-semibold text-foreground/90 mt-1">
              {step === "email" ? "Reset your password" : "Enter Verification Code"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              {step === "email"
                ? "Enter your registered email address and we'll send a 6-digit OTP code."
                : `We have sent a 6-digit code to ${userEmail || "your email"}.`}
            </p>
          </div>
        </div>

        {/* STEP 1: EMAIL INPUT FORM */}
        {step === "email" && (
          <form onSubmit={handleSubmitEmail(onEmailSubmit)} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-foreground">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  {...registerEmail("email")}
                  className={`w-full bg-secondary/80 border ${
                    emailErrors.email ? "border-rose-500" : "border-border"
                  } rounded-xl px-4 py-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
                />
                <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
              {emailErrors.email && (
                <p className="text-xs text-rose-500 font-medium">
                  {emailErrors.email.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-2xl shadow-md shadow-primary/20 transition-all text-base mt-2"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Sending code...
                </span>
              ) : (
                "Send 6-Digit OTP"
              )}
            </Button>
          </form>
        )}

        {/* STEP 2: 6-DIGIT OTP INPUT FORM */}
        {step === "otp" && (
          <form onSubmit={handleSubmitOtp(onOtpSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-foreground text-center">
                6-Digit OTP Code
              </label>
              <div className="flex justify-between items-center gap-2">
                {otpValues.map((val, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      inputRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={handlePaste}
                    className="w-12 h-14 text-center font-bold text-xl bg-secondary/80 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                ))}
              </div>
              {otpErrors.otp && (
                <p className="text-xs text-rose-500 font-medium text-center pt-1">
                  {otpErrors.otp.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading || otpValues.join("").length < 6}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-2xl shadow-md shadow-primary/20 transition-all text-base"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Verifying Code...
                </span>
              ) : (
                "Verify OTP Code"
              )}
            </Button>

            <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
              <button
                type="button"
                onClick={() => setStep("email")}
                className="font-medium hover:text-foreground inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Change email
              </button>
              <button
                type="button"
                onClick={handleResendOtp}
                className="font-semibold text-primary hover:underline"
              >
                Resend code
              </button>
            </div>
          </form>
        )}

        {/* Footer Link */}
        <div className="text-center text-sm text-muted-foreground pt-2">
          Remembered your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline ml-1"
          >
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
