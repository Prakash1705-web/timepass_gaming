
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import {
  Eye,
  EyeOff,
  Gamepad2,
  ShieldCheck,
  Trophy,
  Zap,
  ArrowRight,
} from "lucide-react";

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const { isAuthenticated, login } = useAuth();
  const nav = useNavigate();

  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [loginError, setLoginError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const submit = handleSubmit(async (data) => {
    try {
      setBusy(true);
      setLoginError("");

      await login(data.email, data.password);

      setOk(true);

      setTimeout(() => {
        nav("/", { replace: true });
      }, 500);
    } catch (error) {
      console.error("Login failed:", error);

      setLoginError(
        error instanceof Error
          ? error.message
          : "Invalid email or password. Please try again."
      );
    } finally {
      setBusy(false);
    }
  });

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-orange-500/10 disabled:opacity-50";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090d] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-orange-600/10 blur-[140px]" />
        <div className="absolute -bottom-40 right-0 h-[550px] w-[550px] rounded-full bg-purple-600/10 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* Main Layout */}
      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1500px] grid-cols-1 lg:grid-cols-2">

        {/* Left Gaming Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden p-10 lg:flex xl:pl-25">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/20">
              <Gamepad2 size={26} />
            </div>

            <div>
             <h1 className="text-xl font-black tracking-wide">
                TimePass <span className="text-orange-500">Gaming</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[3px] text-gray-500">
                Gaming Creator Platform
              </p>
            </div>
          </motion.div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-xl">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
             <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-medium text-orange-400">
              <Zap size={14} />
              BUSSID GAMING COMMUNITY
            </span>

             <h2 className="mt-7 text-5xl font-black leading-[1.15] tracking-tight xl:text-6xl">
                EXPLORE THE
                <br />
                WORLD OF
                <br />
                <span className="text-orange-500">BUSSID.</span>
              </h2>

             <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
  Discover exciting Bus Simulator Indonesia gameplay,
  explore custom bus mods, experience amazing map
  modifications and enjoy realistic traffic adventures.
</p>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-3"
            >
              {[
  { icon: Trophy, label: "Bus Mods" },
  { icon: Gamepad2, label: "Map Mods" },
  { icon: ShieldCheck, label: "Traffic Mods" },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 backdrop-blur-xl"
                    >
                      <Icon size={20} className="text-orange-400" />
                      <p className="mt-3 text-xs font-medium text-gray-300">
                        {item.label}
                      </p>
                    </div>
                  );
              })}
            </motion.div>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between text-xs text-gray-600">
           
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Gaming without limits
            </span>
          </div>
        </div>

        {/* Right Login Section */}
        <div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={ok ? { opacity: 0, scale: 1.03 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >

            {/* Mobile Brand */}
            <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600">
                <Gamepad2 size={23} />
              </div>
              <h1 className="text-xl font-black">
                TimePass <span className="text-orange-500">Gaming</span>
              </h1>
            </div>

            {/* Login Card */}
           <div className="animated-login-border shadow-[0_0_35px_rgba(249,115,22,0.12)]">

            <div className="animated-login-inner p-6 backdrop-blur-2xl sm:p-9">

              {/* Heading */}
              <div className="mb-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">
                  <Gamepad2 size={23} className="text-orange-400" />
                </div>

                <h2 className="text-3xl font-bold tracking-tight">
                  Welcome, Gamer!
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Sign in and get ready for your next BUSSID adventure.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={submit} noValidate className="space-y-5">

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                    Email Address
                  </label>

                  <div className="relative">
                    <i className="pi pi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                    <input
                      id="email"
                      type="email"
                      autoComplete="username"
                      placeholder="Enter your email"
                      disabled={busy}
                      className={inputClass}
                      {...register("email", {
                        required: "Enter your email",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                    />
                  </div>

                  {errors.email && (
                    <p className="mt-2 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="pw" className="text-sm font-medium text-gray-300">
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-xs text-orange-400 transition hover:text-orange-300"
                      onClick={() => {
                        // Connect forgot-password workflow here.
                      }}
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative">
                    <i className="pi pi-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                    <input
                      id="pw"
                      type={show ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      disabled={busy}
                      className={inputClass}
                      {...register("password", {
                        required: "Enter your password",
                        minLength: {
                          value: 6,
                          message: "Use at least 6 characters",
                        },
                      })}
                    />

                    <button
                      type="button"
                      onClick={() => setShow((prev) => !prev)}
                      aria-label={show ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-orange-400"
                    >
                      {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="mt-2 text-xs text-red-400">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Login Error */}
                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                  >
                    <i className="pi pi-exclamation-circle mr-2" />
                    {loginError}
                  </motion.div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={busy || ok}
                  className="group mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 py-4 text-sm font-bold text-white shadow-lg shadow-orange-600/20 transition hover:-translate-y-0.5 hover:shadow-orange-600/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {busy ? (
                    <>
                      <i className="pi pi-spin pi-spinner" />
                      Signing in...
                    </>
                  ) : ok ? (
                    <>
                      <i className="pi pi-check-circle" />
                      Login successful
                    </>
                  ) : (
                    <>
                      Access Dashboard
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

              </form>

              {/* Footer */}
              <div className="mt-7 border-t border-white/[0.07] pt-5">
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                  <ShieldCheck size={15} className="text-green-500" />
                  Your workspace is protected
                </div>
              </div>

            </div>
          </div>

            {/* Bottom Text */}
            <p className="mt-7 text-center text-xs text-gray-600">
              © 2026 TimePass Gaming. All rights reserved.
            </p>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
