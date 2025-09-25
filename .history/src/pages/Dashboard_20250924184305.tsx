import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Target,
  Calendar,
  Users,
  ArrowUpRight,
  TrendingUp
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

// Mock data
const mockStats = {
  totalTasks: 6,
  completedTasks: 1,
  pendingTasks: 4,
  overdueTasks: 1,
  weeklyProgress: [
    { day: 'Mon', completed: 0 },
    { day: 'Tue', completed: 0 },
    { day: 'Wed', completed: 6 },
    { day: 'Thu', completed: 0 },
    { day: 'Fri', completed: 0 },
    { day: 'Sat', completed: 0 },
    { day: 'Sun', completed: 0 },
  ]
};

const mockTodayTasks = [
  { id: 1, title: "Review Q4 Budget Reports", priority: "high", status: "pending", dueTime: "10:00 AM", dueDate: "2025-09-24" },
  { id: 2, title: "Team Meeting Preparation", priority: "medium", status: "in-progress", dueTime: "2:00 PM", dueDate: "2025-09-24" },
  { id: 3, title: "Update Project Documentation", priority: "low", status: "pending", dueTime: "4:30 PM", dueDate: "2025-09-24" },
  { id: 4, title: "Client Follow-up Call", priority: "high", status: "pending", dueTime: "5:00 PM", dueDate: "2025-09-24" },
  { id: 5, title: "Finalize Project Plan", priority: "medium", status: "completed", dueTime: "9:00 AM", dueDate: "2025-09-24" },
  { id: 6, title: "Submit Expense Report", priority: "high", status: "overdue", dueTime: "8:00 AM", dueDate: "2025-09-23" },
];

const mockUpcomingMeetings = [
  { id: 1, title: "Weekly Team Standup", time: "9:00 AM", participants: ["Sarah", "Mike", "Alex"] },
  { id: 2, title: "Client Presentation", time: "3:00 PM", participants: ["John", "Emma"] },
  { id: 3, title: "Project Review", time: "4:30 PM", participants: ["Team Lead", "QA"] },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-priority-high text-white';
    case 'medium': return 'bg-priority-medium text-white';
    case 'low': return 'bg-priority-low text-white';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed': return 'text-status-completed';
    case 'in-progress': return 'text-status-progress';
    case 'pending': return 'text-status-pending';
    case 'overdue': return 'text-status-overdue';
    default: return 'text-muted-foreground';
  }
};

const Dashboard = ({ followUps }) => {
  const completionRate = Math.round((mockStats.completedTasks / mockStats.totalTasks) * 100);
  const [openModal, setOpenModal] = useState(false);
  const [selectedStat, setSelectedStat] = useState<string | null>(null);

  const handleStatClick = (stat: string) => {
    setSelectedStat(stat);
    setOpenModal(true);
  };

  const getStatTasks = () => {
    switch (selectedStat) {
      case 'totalTasks':
        return followUps.map(task => ({
          ...task,
          displayStatus: task.status.replace('-', ' ')
        }));
      case 'overdueTasks':
        return followUps.filter(task => {
          const dueDate = new Date(task.deadline);
          const today = new Date('2025-09-24');
          return task.status === 'overdue' || (dueDate < today && task.status !== 'completed');
        }).map(task => ({
          ...task,
          displayStatus: task.status.replace('-', ' ')
        }));
      case 'highPriority':
        return followUps.filter(task => task.priority === 'high').map(task => ({
          ...task,
          displayStatus: task.status.replace('-', ' ')
        }));
      case 'pendingTasks':
        return followUps.filter(task => task.status === 'pending').map(task => ({
          ...task,
          displayStatus: task.status.replace('-', ' ')
        }));
      default:
        return [];
    }
  };

  const getStatDetail = () => {
    const tasks = getStatTasks();
    const count = tasks.length;
    return {
      title: selectedStat?.replace('Tasks', '') || selectedStat || 'Stat Details',
      description: `Total ${selectedStat?.replace('Tasks', '')?.toLowerCase() || selectedStat?.toLowerCase() || 'items'}: ${count}`,
      tasks
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your project overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-card shadow-soft cursor-pointer" onClick={() => handleStatClick('totalTasks')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{followUps.length}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +12% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-success shadow-soft text-white cursor-pointer" onClick={() => handleStatClick('overdueTasks')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Overdue</CardTitle>
            <AlertTriangle className="h-4 w-4 text-white/80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{followUps.filter(f => f.status === 'overdue' || new Date(f.deadline) < new Date('2025-09-24') && f.status !== 'completed').length}</div>
            <p className="text-xs text-white/80">
              Require immediate action
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft cursor-pointer" onClick={() => handleStatClick('highPriority')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">{followUps.filter(f => f.priority === 'high').length}</div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft cursor-pointer" onClick={() => handleStatClick('pendingTasks')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{followUps.filter(f => f.status === 'pending').length}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting action
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Modal for Stat Details */}
      <Dialog open={openModal} onOpenChange={setOpenModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{getStatDetail().title}</DialogTitle>
            <DialogDescription>
              {getStatDetail().description}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto">
            {getStatDetail().tasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-2 border rounded-lg">
                <div className="flex-1">
                  <h4 className="text-sm font-medium">{task.project}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge className={getPriorityColor(task.priority)} variant="secondary">
                      {task.priority}
                    </Badge>
                    <span className={`text-xs ${getStatusColor(task.status)}`}>
                      {task.displayStatus}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {task.deadline}
                </div>
              </div>
            ))}
            {getStatDetail().tasks.length === 0 && (
              <p className="text-center text-muted-foreground">No tasks available.</p>
            )}
          </div>
          <div className="mt-4">
            <Button onClick={() => setOpenModal(false)} className="w-full bg-gradient-primary">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Weekly Progress</CardTitle>
            <CardDescription>Tasks completed this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockStats.weeklyProgress.map((day) => (
                <div key={day.day} className="flex items-center space-x-4">
                  <div className="w-12 text-sm font-medium">{day.day}</div>
                  <div className="flex-1">
                    <Progress value={(day.completed / 20) * 100} className="h-2" />
                  </div>
                  <div className="w-8 text-sm text-muted-foreground">{day.completed}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tasks by Priority */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Tasks by Priority</CardTitle>
            <CardDescription>Current task distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-priority-high"></div>
                  <span className="text-sm">High Priority</span>
                </div>
                <span className="text-sm font-medium">24 tasks</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-priority-medium"></div>
                  <span className="text-sm">Medium Priority</span>
                </div>
                <span className="text-sm font-medium">67 tasks</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-priority-low"></div>
                  <span className="text-sm">Low Priority</span>
                </div>
                <span className="text-sm font-medium">33 tasks</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today & Upcoming Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <Card className="shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Today's Tasks</CardTitle>
              <CardDescription>Your tasks for today</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTodayTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium">{task.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={getPriorityColor(task.priority)} variant="secondary">
                        {task.priority}
                      </Badge>
                      <span className={`text-xs ${getStatusColor(task.status)}`}>
                        {task.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {task.dueTime}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Meetings */}
        <Card className="shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Upcoming Meetings</CardTitle>
              <CardDescription>Your meetings today</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-1" />
              Calendar
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockUpcomingMeetings.map((meeting) => (
                <div key={meeting.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium">{meeting.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Users className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {meeting.participants.join(', ')}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {meeting.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};


// export default Dashboard