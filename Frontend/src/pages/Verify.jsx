import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { server } from "../main";
import Loding from "../Loding";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";

const Verify = () => {
  const [status, setStatus] = useState({ success: "", error: "" });
  const params = useParams();
  const [loading, setLoading] = useState(true);

  async function verifyUser() {
    try {
      const { data } = await axios.post(`${server}/verify/${params.token}`);
      setStatus({ success: data.message, error: "" });
    } catch (error) {
      setStatus({ success: "", error: error.response?.data?.message || "Verification Failed" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { verifyUser(); }, []);

  if (loading) return <Loding />;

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

      <div className="w-full max-w-md space-y-8 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 z-10 text-center">
        {status.success && (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
             <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
             </div>
             <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Success!</h2>
             <p className="text-gray-500">{status.success}</p>
             <Link to="/login" className="mt-8 flex justify-center items-center w-full py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-green-500 hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
               Login Now <ArrowRight className="w-4 h-4 ml-2" />
             </Link>
          </motion.div>
        )}
        
        {status.error && (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
             <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
                <XCircle className="w-10 h-10 text-red-500" />
             </div>
             <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Verification Failed</h2>
             <p className="text-red-500 font-medium">{status.error}</p>
             <Link to="/login" className="mt-8 flex justify-center items-center w-full py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">
               Return to Login
             </Link>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Verify;