"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Phone, Eye, EyeOff } from "lucide-react";
import { login, signup } from "@/lib/api";
import toast from "react-hot-toast";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string }) => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  onLoginSuccess,
}: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mobile validation
    if (formData.phone.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }
    // Email validation (signup only)
    if (!isLogin) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        toast.error("Please enter a valid email address");
        return;
      }
    }
    (async () => {
      try {
        if (isLogin) {
          const resp = await login(formData.phone, formData.password);
          // store token if present in response (defensive: some APIs return different shapes)
          try {
            const token =
              resp?.access_token ??
              resp?.token ??
              resp?.data?.access_token ??
              resp?.data?.token ??
              resp?.data?.accessToken ??
              resp?.accessToken ??
              resp?.data?.token;
            if (token && typeof window !== "undefined") {
              sessionStorage.setItem("fixon_token", token);
            }
          } catch (e) {
            // ignore
          }
          // try to extract user info
          const user = resp?.data ?? resp ?? {};
          const name =
            user.username ??
            user.name ??
            formData.name ??
            (formData.email ? formData.email.split("@")[0] : formData.phone);
          const email = user.email ?? formData.email;
          onLoginSuccess({ name, email });
        } else {
          await signup({
            username: formData.name,
            mobile: formData.phone,
            email: formData.email,
            password: formData.password,
          });
          // After signup, attempt login
          const resp = await login(formData.phone, formData.password);
          try {
            const token =
              resp?.access_token ??
              resp?.token ??
              resp?.data?.access_token ??
              resp?.data?.token ??
              resp?.data?.accessToken ??
              resp?.accessToken ??
              resp?.data?.token;
            if (token && typeof window !== "undefined") {
              sessionStorage.setItem("fixon_token", token);
            }
          } catch (e) {}
          const user = resp?.data ?? resp ?? {};
          const name =
            user.username ??
            user.name ??
            formData.name ??
            (formData.email ? formData.email.split("@")[0] : formData.phone);
          const email = user.email ?? formData.email;
          onLoginSuccess({ name, email });
        }
        onClose();
      } catch (err: any) {
        console.error("Auth failed", err);
        // toast is already shown by the API interceptor for server errors
      }
    })();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Restrict phone field to digits only, max 10
    if (name === "phone") {
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, phone: digits });
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Scrollable centering wrapper */}
          <div className="relative flex min-h-full items-center justify-center p-3 sm:p-4">
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md my-auto"
            >
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="relative bg-fixon-gradient px-6 pt-6 pb-6 sm:px-8 sm:pt-8 sm:pb-7 overflow-hidden">
                {/* decorative circles */}
                <div className="absolute -top-10 -right-8 w-32 h-32 rounded-full bg-white/10" />
                <div className="absolute -bottom-12 -left-10 w-32 h-32 rounded-full bg-white/10" />
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all z-10"
                >
                  <X className="text-white" size={20} />
                </button>
                <div className="relative text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-3 mx-auto overflow-hidden ring-4 ring-white/30">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/fixon.jpeg"
                      alt="Fixon"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {isLogin ? "Welcome Back" : "Create Account"}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 mt-1">
                    {isLogin
                      ? "Sign in to continue to Fixon"
                      : "Join Fixon for quality home services"}
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="p-5 sm:p-8">
                {/* Toggle Tabs */}
                <div className="flex bg-gray-100 rounded-full p-1 mb-5 sm:mb-6">
                  <button
                    onClick={() => setIsLogin(true)}
                    className={`flex-1 py-2.5 rounded-full font-semibold transition-all ${
                      isLogin
                        ? "bg-fixon-gradient text-white shadow-md"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setIsLogin(false)}
                    className={`flex-1 py-2.5 rounded-full font-semibold transition-all ${
                      !isLogin
                        ? "bg-fixon-gradient text-white shadow-md"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {!isLogin && (
                    <div className="relative">
                      <User
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        size={20}
                      />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Full Name"
                        required={!isLogin}
                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                      />
                    </div>
                  )}

                  {isLogin ? (
                    <div className="relative">
                      <Phone
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        size={20}
                      />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Mobile Number (10 digits)"
                        required
                        inputMode="numeric"
                        maxLength={10}
                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="relative">
                        <Mail
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          size={20}
                        />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Email Address"
                          required
                          className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                        />
                      </div>

                      <div className="relative">
                        <Phone
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          size={20}
                        />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Mobile Number (10 digits)"
                          required={!isLogin}
                          inputMode="numeric"
                          maxLength={10}
                          className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                        />
                      </div>
                    </>
                  )}

                  <div className="relative">
                    <Lock
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Password"
                      required
                      className="w-full pl-12 pr-12 py-3.5 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  {isLogin && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="text-sm text-fixon-red hover:text-fixon-orange font-medium"
                      >
                        Forgot Password?
                      </button>
                    </div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-3.5 bg-fixon-gradient text-white rounded-xl font-semibold text-lg shadow-fixon-glow hover:shadow-2xl transition-all"
                  >
                    {isLogin ? "Login" : "Create Account"}
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">
                      Or continue with
                    </span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-3 border-2 border-gray-200 rounded-xl hover:border-fixon-orange hover:bg-fixon-orange/5 transition-all font-medium flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </button>
                  <button className="py-3 border-2 border-gray-200 rounded-xl hover:border-fixon-orange hover:bg-fixon-orange/5 transition-all font-medium flex items-center justify-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </button>
                </div>
              </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
