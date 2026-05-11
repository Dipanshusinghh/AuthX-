import React, { useEffect, useState } from "react";
import { AppData } from "../context/AppContext";
import api from "../apiIntercepter";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, ShieldCheck, Clock, Key, ArrowRight, Settings, LogOut, Activity } from "lucide-react";

const Dashboard = () => {
  const { user, logoutUser, sessionInfo } = AppData();
  const [adminData, setAdminData] = useState("");
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const navigate = useNavigate();

  async function fetchAdminData() {
    setLoadingAdmin(true);
    try {
      const { data } = await api.get("/admin");
      setAdminData(data.message);
    } catch (error) {
      toast.error("Failed to load admin data");
    } finally {
      setLoadingAdmin(false);
    }
  }

  useEffect(() => {
    if (user?.role === "admin") {
      fetchAdminData();
    }
  }, [user]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gray-50/50 p-4 sm:p-8 relative"
    >
      <div className="absolute top-0 left-0 w-full h-64 bg-primary/5 -z-10" />
      
      <div className="max-w-6xl mx-auto space-y-8 mt-4">

        {/* HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Activity className="w-8 h-8 text-primary" />
              Dashboard
            </h1>
            <p className="text-gray-500 mt-1">Manage your account and view session details</p>
          </div>

          <button
            onClick={() => logoutUser(navigate)}
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-5 py-2.5 rounded-xl font-medium transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* PROFILE CARD */}
          <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
              <div className="bg-primary/10 p-2 rounded-lg">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">User Information</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium text-gray-900">{user?.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-medium text-gray-900">{user?.email}</p>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-gray-500">Role</p>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${
                  user?.role === "admin"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-gray-100 text-gray-700"
                }`}>
                  {user?.role === "admin" && <ShieldCheck className="w-4 h-4" />}
                  {user?.role}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-gray-500">Status</p>
                {user?.isVerified ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                    <ShieldCheck className="w-4 h-4" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700">
                    Unverified
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* ACTIONS */}
          <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Settings className="w-6 h-6 text-orange-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Quick Actions</h2>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate("/reset-password")}
                className="w-full flex items-center justify-between bg-gray-50 hover:bg-gray-100 text-gray-700 px-4 py-3 rounded-xl transition-colors group"
              >
                <span className="flex items-center gap-3 font-medium">
                  <Key className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                  Reset Password
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button
                onClick={() => navigate("/me")}
                className="w-full flex items-center justify-between bg-gray-50 hover:bg-gray-100 text-gray-700 px-4 py-3 rounded-xl transition-colors group"
              >
                <span className="flex items-center gap-3 font-medium">
                  <User className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                  View Profile
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </motion.div>

          {/* SESSION INFO */}
          {sessionInfo && (
            <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-3">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Session Security Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Session ID</p>
                  <p className="font-mono text-sm text-gray-800 break-all">{sessionInfo.sessionId}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Login Time</p>
                  <p className="text-sm text-gray-800">{new Date(sessionInfo.loginTime).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Last Activity</p>
                  <p className="text-sm text-gray-800">{sessionInfo.lastActivity || new Date().toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ADMIN PANEL */}
          {user?.role === "admin" && (
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-purple-500 to-indigo-600 p-6 rounded-2xl shadow-sm text-white lg:col-span-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                <ShieldCheck className="w-48 h-48" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
                  <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                    <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold">Admin Control Panel</h2>
                </div>

                {loadingAdmin ? (
                  <div className="flex items-center gap-3 text-white/80">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Loading secure admin data...
                  </div>
                ) : adminData ? (
                  <div className="p-5 bg-black/20 backdrop-blur-md border border-white/10 rounded-xl font-mono text-sm">
                    <p className="text-purple-200 mb-2">// Secure Message Payload</p>
                    {adminData}
                  </div>
                ) : (
                  <p className="text-white/70 italic">No admin data available.</p>
                )}
              </div>
            </motion.div>
          )}

        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;