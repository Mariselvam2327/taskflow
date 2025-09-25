import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Layout } from "./components/layout/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import FollowUps from "./pages/FollowUps";
import Calendar from "./pages/Calendar";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([
    { id: 1, name: "Finance Review", description: "Q4 financial analysis" },
    { id: 2, name: "Marketing Q1", description: "Q1 marketing strategy" },
    { id: 3, name: "Web Development", description: "Frontend development" },
    { id: 4, name: "Client Relations", description: "Client meeting prep" },
  ]);
  const [persons, setPersons] = useState([
    { id: 1, name: "John Doe", role: "Finance Lead" },
    { id: 2, name: "Sarah Smith", role: "Marketing Lead" },
    { id: 3, name: "Mike Johnson", role: "Developer" },
    { id: 4, name: "Emma Davis", role: "Client Manager" },
  ]);
  const [teams, setTeams] = useState([
    { id: 1, name: "Finance Team", lead: "John Doe" },
    { id: 2, name: "Marketing Team", lead: "Sarah Smith" },
    { id: 3, name: "Development Team", lead: "Mike Johnson" },
    { id: 4, name: "Client Team", lead: "Emma Davis" },
  ]);
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: "Complete Q4 Financial Report",
      priority: "high",
      assignedTo: "John Doe",
      type: "execution",
      status: "in-progress",
      dueDate: "2024-01-15",
      project: "Finance Review",
    },
    {
      id: 2,
      name: "Code Review - Frontend",
      priority: "high",
      assignedTo: "Mike Johnson",
      type: "execution",
      status: "completed",
      dueDate: "2024-01-12",
      project: "Web Development",
    },
    {
      id: 3,
      name: "Client Meeting Preparation",
      priority: "low",
      assignedTo: "Emma Davis",
      type: "execution",
      status: "not-started",
      dueDate: "2024-01-20",
      project: "Client Relations",
    },
  ]);
  const [followUps, setFollowUps] = useState([
    {
      id: 1,
      project: "Website Redesign",
      person: "Sarah Johnson",
      description: "Review the latest mockups and provide feedback on user experience improvements",
      priority: "high",
      deadline: "2024-01-16",
      status: "pending",
      team: "Design Team",
    },
    {
      id: 2,
      project: "Marketing Campaign Q1",
      person: "Mike Davis",
      description: "Follow up on budget approval for social media advertising",
      priority: "medium",
      deadline: "2024-01-18",
      status: "pending",
      team: "Marketing Team",
    },
    {
      id: 3,
      project: "Client Onboarding",
      person: "Emma Wilson",
      description: "Check on client satisfaction and gather feedback for improvements",
      priority: "low",
      deadline: "2024-01-20",
      status: "completed",
      team: "Customer Success",
    },
    {
      id: 4,
      project: "Security Audit",
      person: "Alex Thompson",
      description: "Follow up on the security audit findings and implementation timeline",
      priority: "high",
      deadline: "2024-01-14",
      status: "overdue",
      team: "IT Security",
    },
  ]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          {/* Login route */}
          <Route
            path="/login"
            element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />}
          />

          {/* Protected routes */}
          {user ? (
            <Route path="/" element={<Layout user={user} onLogout={handleLogout} />}>
              <Route index element={<Navigate to="/dashboard" />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="tasks" element={<Tasks projects={projects} persons={persons} tasks={tasks} setTasks={setTasks} />} />
              <Route path="followups" element={<FollowUps projects={projects} persons={persons} teams={teams} followUps={followUps} setFollowUps={setFollowUps} />} />
              <Route path="calendar" element={<Calendar />} />
              <Route path="users" element={<Users />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          ) : (
            <Route path="*" element={<Navigate to="/login" />} />
          )}
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;