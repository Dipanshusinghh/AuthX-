import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { server } from "../main";
import { toast } from "react-toastify";
import { AppData } from "../context/AppContext";
import { motion } from "framer-motion";
import { ShieldCheck, Loader2, ArrowLeft } from "lucide-react";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);
  const navigate = useNavigate();
  const { setIsAuth, setUser } = AppData();

  const submitHandler = async (e) => {
    setBtnLoading(true);
    e.preventDefault();
    const email = localStorage.getItem("email");
    try {
      const { data } = await axios.post(
        `${server}/verify`,
        { email, otp },
        { withCredentials: true }
      );
      toast.success(data.message);
      setIsAuth(true);
      setUser(data.user);
      localStorage.removeItem("email");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Verification Failed");
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex min-h-screen items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background decoration elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-3xl" />

      <div className="w-full max-w-md space-y-8 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 z-10">
        <div className="text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6"
          >
            <ShieldCheck className="w-8 h-8 text-primary" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
            Security Check
          </h2>
          <p className="text-sm text-gray-500">
            Please enter the OTP sent to your email
          </p>
        </div>

        <form onSubmit={submitHandler} className="mt-8 space-y-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                One-Time Password
              </label>
              <input
                type="number"
                className="block w-full px-4 py-3 text-center text-2xl tracking-[0.5em] bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                placeholder="000000"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={btnLoading}
            className={`w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white ${
              btnLoading
                ? "bg-primary/70 cursor-not-allowed"
                : "bg-primary hover:bg-primary-hover"
            } transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary`}
          >
            {btnLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Verifying...
              </>
            ) : (
              "Confirm Code"
            )}
          </motion.button>
          
          <div className="text-center mt-6">
             <Link to="/login" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-primary transition-colors">
               <ArrowLeft className="w-4 h-4 mr-1" />
               Back to Login
             </Link>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default VerifyOtp;