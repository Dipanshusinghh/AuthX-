import React from "react";
import { AppData } from "../context/AppContext";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, LayoutDashboard, LogOut, ChevronRight } from "lucide-react";

const Home = () => {
  const { logoutUser, user } = AppData();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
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
      className="min-h-screen bg-gray-50 relative overflow-hidden"
    >
      <div className="absolute top-0 w-full h-[40vh] bg-gradient-to-b from-primary/90 to-primary-hover rounded-b-[3rem] shadow-xl z-0" />
      
      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute top-20 right-20 w-48 h-48 bg-white/10 rounded-full blur-3xl" />

      <div className="relative z-10 pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center sm:text-left"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-2 drop-shadow-sm">
            Hello, {user?.name || "User"} 👋
          </h1>
          <p className="text-primary-100 text-lg sm:text-xl font-medium text-white/80">
            Welcome to your control center
          </p>
        </motion.header>

        <main>
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white p-8 sm:p-10">
            <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Quick Actions
              </h2>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* My Profile */}
              <motion.div variants={itemVariants}>
                <Link
                  to="/me"
                  className="group flex items-center p-6 bg-gray-50/50 border border-gray-200 rounded-2xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <div className="h-14 w-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mr-5 group-hover:scale-110 transition-transform">
                    <User className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 font-semibold text-lg">My Profile</h3>
                    <p className="text-sm text-gray-500 mt-1">View & edit account details</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                </Link>
              </motion.div>

              {/* Admin Dashboard */}
              {user && user.role === "admin" && (
                <motion.div variants={itemVariants}>
                  <Link
                    to="/admin"
                    className="group flex items-center p-6 bg-gray-50/50 border border-gray-200 rounded-2xl hover:border-purple-500/50 hover:bg-purple-50/50 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div className="h-14 w-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mr-5 group-hover:scale-110 transition-transform">
                      <LayoutDashboard className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 font-semibold text-lg">Admin Dashboard</h3>
                      <p className="text-sm text-gray-500 mt-1">Manage users & system</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
                  </Link>
                </motion.div>
              )}

              {/* Logout */}
              <motion.div variants={itemVariants} className={user?.role === 'admin' ? "md:col-span-2" : ""}>
                <button
                  onClick={() => logoutUser(navigate)}
                  className={`w-full group flex items-center p-6 bg-gray-50/50 border border-gray-200 rounded-2xl hover:border-red-500/50 hover:bg-red-50/50 transition-all duration-300 shadow-sm hover:shadow-md ${user?.role === 'admin' ? "max-w-md mx-auto" : ""}`}
                >
                  <div className="h-14 w-14 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mr-5 group-hover:scale-110 group-hover:-rotate-12 transition-transform">
                    <LogOut className="w-7 h-7" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-gray-900 font-semibold text-lg">Logout</h3>
                    <p className="text-sm text-gray-500 mt-1">End your session securely</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-red-600 transition-colors" />
                </button>
              </motion.div>
            </motion.div>

          </div>
        </main>
      </div>
    </motion.div>
  );
};

export default Home;
