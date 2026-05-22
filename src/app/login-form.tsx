"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginForm() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [loading, setLoading] = useState(false);

  function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 800);
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    if (!otp.trim()) return;
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  }

  return (
    <div className="w-full">
      {step === "phone" ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-sm font-medium text-foreground/80">
              Mobile Number
            </Label>
            <div className="flex items-center gap-2">
              <span className="flex h-9 items-center rounded-md border border-input bg-muted px-3 text-sm text-muted-foreground select-none">
                +91
              </span>
              <Input
                id="phone"
                type="tel"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 tracking-wide"
                autoFocus
              />
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={loading || !phone.trim()}>
            {loading ? "Sending OTP…" : "Send OTP"}
          </Button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="otp" className="text-sm font-medium text-foreground/80">
                One-Time Password
              </Label>
              <button
                type="button"
                onClick={() => { setStep("phone"); setOtp(""); }}
                className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
              >
                Change number
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              OTP sent to +91 {phone}
            </p>
            <Input
              id="otp"
              type="text"
              inputMode="numeric"
              placeholder="• • • • • •"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              className="tracking-[0.4em] text-center font-mono text-lg"
              autoFocus
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading || !otp.trim()}>
            {loading ? "Verifying…" : "Verify & Sign In"}
          </Button>
        </form>
      )}
    </div>
  );
}
