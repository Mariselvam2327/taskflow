// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { Layout } from "./components/layout/Layout";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Tasks from "./pages/Tasks";
// import FollowUps from "./pages/FollowUps";
// import Calendar from "./pages/Calendar";
// import Users from "./pages/Users";
// import Settings from "./pages/Settings";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// const App = () => {
//   interface User {
//     id: string;
//     name: string;
//     email: string;
//     role: 'superadmin' | 'admin' | 'user';
//     avatar?: string;
//     // Add other user properties as needed
//   }
  
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const storedUser = localStorage.getItem('user');
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//     setLoading(false);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     setUser(null);
//   };

//   if (loading) {
//     return <div className="min-h-screen bg-background flex items-center justify-center">
//       <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
//     </div>;
//   }

  
//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <Routes>
//             <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard"  replace  />} />
//             {user ? (
//               <Route path="/" element={<Layout user={user} onLogout={handleLogout} />}>
//                 <Route index element={<Navigate to="/dashboard" />} />
//                 <Route path="dashboard" element={<Dashboard />} />
//                 <Route path="tasks" element={<Tasks />} />
//                 <Route path="followups" element={<FollowUps />} />
//                 <Route path="calendar" element={<Calendar />} />
//                 <Route path="users" element={<Users />} />
//                 <Route path="settings" element={<Settings />} />
//               </Route>
//             ) : (
//               <Route path="*" element={<Navigate to="/login"  replace/>} />
//             )}
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </BrowserRouter>
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Sonner } from "@/components/ui/sonner";

import { Layout } from "./components/layout/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import FollowUps from "./pages/FollowUps";
import Calendar from "./pages/Calendar";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

export default function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user") || "null");
  });

  useEffect(() => {
    // Listen to localStorage changes (like login/logout)
    const handleStorage = () => {
      setUser(JSON.parse(localStorage.getItem("user") || "null"));
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null); // trigger rerender
  };

  return (
    <TooltipProvider>
      <Toaster />
      <Sonner />

      <Routes>
        {/* Login route */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" replace />}
        />

        {/* Protected routes */}
        {user ? (
          <Route path="/" element={<Layout user={user} onLogout={handleLogout} />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="followups" element={<FollowUps />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="users" element={<Users />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}

        {/* Fallback for unknown routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  );
}
