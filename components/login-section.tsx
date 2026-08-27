"use client";

import { useState } from "react";
import { Play, CheckCircle2, UserPlus, LogIn } from "lucide-react";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <section className="py-16 bg-[#000c2a] relative">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[480px]">
          {/* Left side - Clean light image & illustration background */}
          <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8 flex flex-col justify-between relative overflow-hidden border-b md:border-b-0 md:border-r border-blue-100">
            {/* Subtle decorative circles */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200/30 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-200/30 rounded-full blur-2xl"></div>

            <div className="relative z-10 text-center mb-6">
              <span className="inline-block px-3 py-1 bg-blue-100 text-[#00418d] rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                Verified Skill Testing
              </span>
              <h2 className="text-3xl font-extrabold text-slate-800 leading-tight">
                Skill Assessment <span className="text-[#00418d]">Platform</span>
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-xs mx-auto">
                Authenticate skills, simplify hiring, and join thousands of evaluated professionals.
              </p>
            </div>

            {/* Light feature highlights */}
            <div className="relative z-10 space-y-3 my-4">
              <div className="flex items-center gap-3 bg-white/80 backdrop-blur p-3 rounded-xl shadow-sm border border-slate-100">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 text-[#00418d] flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-left text-xs">
                  <p className="font-semibold text-slate-800">Biometric Authenticated</p>
                  <p className="text-slate-500">Secure proctored environment</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/80 backdrop-blur p-3 rounded-xl shadow-sm border border-slate-100">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 text-[#f73e5d] flex items-center justify-center flex-shrink-0">
                  <Play className="w-5 h-5" />
                </div>
                <div className="text-left text-xs">
                  <p className="font-semibold text-slate-800">Instant Score Reports</p>
                  <p className="text-slate-500">Shareable verified certificates</p>
                </div>
              </div>
            </div>

            <div className="relative z-10 text-center text-xs text-slate-500 pt-2 border-t border-slate-200/60">
              SkillKwiz – Verified Skills, Simplified Hiring
            </div>
          </div>

          {/* Right side - Login / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex flex-col justify-center text-white">
            {/* Toggle Tabs */}
            <div className="flex bg-[#003370] rounded-xl p-1 mb-6">
              <button
                type="button"
                onClick={() => setMode("signin")}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  mode === "signin"
                    ? "bg-[#f73e5d] text-white shadow-md"
                    : "text-blue-200 hover:text-white"
                }`}
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  mode === "signup"
                    ? "bg-[#f73e5d] text-white shadow-md"
                    : "text-blue-200 hover:text-white"
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Sign Up
              </button>
            </div>

            <h2 className="text-xl font-bold mb-4 text-center">
              {mode === "signin" ? "Sign in to SkillKwiz" : "Create SkillKwiz Account"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full bg-white text-slate-800 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f73e5d] text-sm"
                  />
                </div>
              )}

              <div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full bg-white text-slate-800 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f73e5d] text-sm"
                />
              </div>

              <div>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  className="w-full bg-white text-slate-800 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f73e5d] text-sm"
                />
              </div>

              {mode === "signin" ? (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center cursor-pointer text-blue-100">
                    <input type="checkbox" className="h-4 w-4 mr-2 rounded border-gray-300" />
                    Remember me
                  </label>
                  <a href="#" className="text-blue-200 hover:text-white hover:underline">
                    Forgot Password?
                  </a>
                </div>
              ) : (
                <div className="text-xs text-blue-100 flex items-center gap-2">
                  <input type="checkbox" required className="h-4 w-4 rounded" />
                  <span>I agree to the Terms & Privacy Policy</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#f73e5d] hover:bg-[#e0304f] text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all text-sm cursor-pointer mt-2"
              >
                {mode === "signin" ? "Sign In" : "Create Account"}
              </button>

              <div className="text-center pt-2">
                <p className="text-xs text-blue-200 mb-3">— Or continue with —</p>
                <div className="flex justify-center space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowThankYou(true)}
                    className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors shadow-sm"
                    aria-label="Login with Google"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        fill="#EA4335"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowThankYou(true)}
                    className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors shadow-sm"
                    aria-label="Login with Apple"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.64c.67-.82 1.13-1.96.99-3.1-.98.04-2.18.66-2.88 1.47-.63.72-1.18 1.89-1.03 3.01 1.1.09 2.23-.55 2.92-1.38z"
                        fill="#000000"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Thank You Success Modal */}
      {showThankYou && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-2xl border border-slate-100 transform scale-100">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Thank You!</h3>
            <p className="text-sm text-slate-600 mb-6">
              Your {mode === "signin" ? "sign in" : "account registration"} request has been processed successfully.
            </p>
            <button
              onClick={() => setShowThankYou(false)}
              className="w-full bg-[#00418d] text-white py-2.5 rounded-xl font-semibold hover:bg-[#003370] transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

