// import { useState } from "react";
// import { Plus, Download, Search, Filter, Edit, Trash2, Paperclip } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { 
//   Select, 
//   SelectContent, 
//   SelectItem, 
//   SelectTrigger, 
//   SelectValue 
// } from "@/components/ui/select";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";

// // Mock data
// const mockTasks = [
//   {
//     id: 1,
//     name: "Complete Q4 Financial Report",
//     priority: "high",
//     assignedTo: "John Doe",
//     type: "execution",
//     status: "in-progress",
//     dueDate: "2024-01-15",
//     attachments: 2,
//     project: "Finance Review"
//   },
//   {
//     id: 2,
//     name: "Update Marketing Campaign",
//     priority: "medium",
//     assignedTo: "Sarah Smith",
//     type: "follow-up",
//     status: "pending",
//     dueDate: "2024-01-18",
//     attachments: 0,
//     project: "Marketing Q1"
//   },
//   {
//     id: 3,
//     name: "Code Review - Frontend",
//     priority: "high",
//     assignedTo: "Mike Johnson",
//     type: "execution",
//     status: "completed",
//     dueDate: "2024-01-12",
//     attachments: 1,
//     project: "Web Development"
//   },
//   {
//     id: 4,
//     name: "Client Meeting Preparation",
//     priority: "low",
//     assignedTo: "Emma Davis",
//     type: "execution",
//     status: "not-started",
//     dueDate: "2024-01-20",
//     attachments: 0,
//     project: "Client Relations"
//   },
// ];

// const getPriorityColor = (priority: string) => {
//   switch (priority) {
//     case 'high': return 'bg-priority-high text-white';
//     case 'medium': return 'bg-priority-medium text-white';
//     case 'low': return 'bg-priority-low text-white';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// const getStatusColor = (status: string) => {
//   switch (status) {
//     case 'completed': return 'bg-status-completed text-white';
//     case 'in-progress': return 'bg-status-progress text-white';
//     case 'pending': return 'bg-status-pending text-white';
//     case 'not-started': return 'bg-muted text-muted-foreground';
//     case 'overdue': return 'bg-status-overdue text-white';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// export default function Tasks() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [priorityFilter, setPriorityFilter] = useState("all");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [typeFilter, setTypeFilter] = useState("all");
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  

//   const filteredTasks = mockTasks.filter(task => {
//     const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          task.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
//     const matchesStatus = statusFilter === "all" || task.status === statusFilter;
//     const matchesType = typeFilter === "all" || task.type === typeFilter;
    
//     return matchesSearch && matchesPriority && matchesStatus && matchesType;
//   });

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">My Tasks</h1>
//           <p className="text-muted-foreground">Manage and track your tasks</p>
//         </div>
//         <div className="flex space-x-3">
//           <Button variant="outline">
//             <Download className="w-4 h-4 mr-2" />
//             Export
//           </Button>
//           <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
//             <DialogTrigger asChild>
//               <Button className="bg-gradient-primary">
//                 <Plus className="w-4 h-4 mr-2" />
//                 Add Task
//               </Button>
//             </DialogTrigger>
//             <DialogContent className="sm:max-w-[500px]">
//               <DialogHeader>
//                 <DialogTitle>Add New Task</DialogTitle>
//                 <DialogDescription>
//                   Create a new task and assign it to team members.
//                 </DialogDescription>
//               </DialogHeader>
//               <div className="grid gap-4 py-4">
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="taskType" className="text-right">Type</Label>
//                   <Select>
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select type" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="execution">Execution</SelectItem>
//                       <SelectItem value="follow-up">Follow-up</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="project" className="text-right">Project</Label>
//                   <Select>
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select project" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="finance">Finance Review</SelectItem>
//                       <SelectItem value="marketing">Marketing Q1</SelectItem>
//                       <SelectItem value="development">Web Development</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="description" className="text-right">Description</Label>
//                   <Textarea placeholder="Task description..." className="col-span-3" />
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="priority" className="text-right">Priority</Label>
//                   <Select>
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select priority" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="high">High</SelectItem>
//                       <SelectItem value="medium">Medium</SelectItem>
//                       <SelectItem value="low">Low</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="assignedTo" className="text-right">Assigned To</Label>
//                   <Select>
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select assignee" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="john">John Doe</SelectItem>
//                       <SelectItem value="sarah">Sarah Smith</SelectItem>
//                       <SelectItem value="mike">Mike Johnson</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="dueDate" className="text-right">Due Date</Label>
//                   <Input type="date" className="col-span-3" />
//                 </div>
//               </div>
//               <DialogFooter>
//                 <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
//                   Cancel
//                 </Button>
//                 <Button className="bg-gradient-primary">Create Task</Button>
//               </DialogFooter>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>

//       {/* Filters */}
//       <Card className="shadow-soft">
//         <CardHeader>
//           <CardTitle className="text-lg">Filters</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//               <Input
//                 placeholder="Search tasks..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10"
//               />
//             </div>
//             <Select value={priorityFilter} onValueChange={setPriorityFilter}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Priority" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Priorities</SelectItem>
//                 <SelectItem value="high">High</SelectItem>
//                 <SelectItem value="medium">Medium</SelectItem>
//                 <SelectItem value="low">Low</SelectItem>
//               </SelectContent>
//             </Select>
//             <Select value={statusFilter} onValueChange={setStatusFilter}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Status" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Status</SelectItem>
//                 <SelectItem value="completed">Completed</SelectItem>
//                 <SelectItem value="in-progress">In Progress</SelectItem>
//                 <SelectItem value="pending">Pending</SelectItem>
//                 <SelectItem value="not-started">Not Started</SelectItem>
//               </SelectContent>
//             </Select>
//             <Select value={typeFilter} onValueChange={setTypeFilter}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Types</SelectItem>
//                 <SelectItem value="execution">Execution</SelectItem>
//                 <SelectItem value="follow-up">Follow-up</SelectItem>
//               </SelectContent>
//             </Select>
//             <Button variant="outline" onClick={() => {
//               setSearchTerm("");
//               setPriorityFilter("all");
//               setStatusFilter("all");
//               setTypeFilter("all");
//             }}>
//               <Filter className="w-4 h-4 mr-2" />
//               Clear
//             </Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Tasks Table */}
//       <Card className="shadow-soft">
//         <CardHeader>
//           <CardTitle>Tasks ({filteredTasks.length})</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Task Name</TableHead>
//                 <TableHead>Priority</TableHead>
//                 <TableHead>Assigned To</TableHead>
//                 <TableHead>Type</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Due Date</TableHead>
//                 <TableHead>Attachments</TableHead>
//                 <TableHead>Actions</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredTasks.map((task) => (
//                 <TableRow key={task.id}>
//                   <TableCell>
//                     <div>
//                       <div className="font-medium">{task.name}</div>
//                       <div className="text-sm text-muted-foreground">{task.project}</div>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <Badge className={getPriorityColor(task.priority)} variant="secondary">
//                       {task.priority}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>{task.assignedTo}</TableCell>
//                   <TableCell className="capitalize">{task.type}</TableCell>
//                   <TableCell>
//                     <Badge className={getStatusColor(task.status)} variant="secondary">
//                       {task.status.replace('-', ' ')}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>{task.dueDate}</TableCell>
//                   <TableCell>
//                     {task.attachments > 0 && (
//                       <div className="flex items-center text-muted-foreground">
//                         <Paperclip className="w-4 h-4 mr-1" />
//                         {task.attachments}
//                       </div>
//                     )}
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex space-x-2">
//                       <Button variant="ghost" size="sm">
//                         <Edit className="w-4 h-4" />
//                       </Button>
//                       <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
//                         <Trash2 className="w-4 h-4" />
//                       </Button>
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }






import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Filter } from "lucide-react"
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Badge,
} from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

// Task Type
type Task = {
  id: number
  title: string
  priority: "high" | "medium" | "low"
  status: "completed" | "in-progress" | "pending" | "not-started"
  type: "execution" | "follow-up"
  dueDate: string
}

export default function TaskDashboard() {
  // States
  const [searchTerm, setSearchTerm] = useState("")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Prepare monthly report",
      priority: "high",
      status: "in-progress",
      type: "execution",
      dueDate: "2025-09-25",
    },
    {
      id: 2,
      title: "Follow up with client",
      priority: "medium",
      status: "pending",
      type: "follow-up",
      dueDate: "2025-09-26",
    },
  ])

  // Add Task
  const addTask = (task: Task) => setTasks([...tasks, task])

  // Filters
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter
    const matchesStatus = statusFilter === "all" || task.status === statusFilter
    const matchesType = typeFilter === "all" || task.type === typeFilter
    return matchesSearch && matchesPriority && matchesStatus && matchesType
  })

  // Helpers
  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
    }
  }

  const getStatusColor = (status: Task["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "in-progress":
        return "bg-blue-500"
      case "pending":
        return "bg-orange-500"
      case "not-started":
        return "bg-gray-400"
    }
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center"
      >
        <h1 className="text-2xl font-bold text-gray-800">Task Dashboard</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 text-white hover:bg-blue-700 rounded-2xl shadow-md">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Task</DialogTitle>
            </DialogHeader>
            <TaskForm onAddTask={addTask} />
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Filters */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Priority Filter */}
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="not-started">Not Started</SelectItem>
              </SelectContent>
            </Select>

            {/* Type Filter */}
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="execution">Execution</SelectItem>
                <SelectItem value="follow-up">Follow-up</SelectItem>
              </SelectContent>
            </Select>

            {/* Clear Button */}
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setPriorityFilter("all")
                setStatusFilter("all")
                setTypeFilter("all")
              }}
            >
              <Filter className="w-4 h-4 mr-2" />
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tasks Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg">Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Due Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.title}</TableCell>
                  <TableCell>
                    <Badge className={`${getPriorityColor(task.priority)} text-white`}>
                      {task.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getStatusColor(task.status)} text-white`}>
                      {task.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{task.type}</TableCell>
                  <TableCell>{task.dueDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

// Task Form Component
function TaskForm({ onAddTask }: { onAddTask: (task: Task) => void }) {
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState<Task["priority"]>("medium")
  const [status, setStatus] = useState<Task["status"]>("not-started")
  const [type, setType] = useState<Task["type"]>("execution")
  const [dueDate, setDueDate] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !dueDate) return

    const newTask: Task = {
      id: Date.now(),
      title,
      priority,
      status,
      type,
      dueDate,
    }

    onAddTask(newTask)
    setTitle("")
    setPriority("medium")
    setStatus("not-started")
    setType("execution")
    setDueDate("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />

      <Select value={priority} onValueChange={(val: Task["priority"]) => setPriority(val)}>
        <SelectTrigger>
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="low">Low</SelectItem>
        </SelectContent>
      </Select>

      <Select value={status} onValueChange={(val: Task["status"]) => setStatus(val)}>
        <SelectTrigger>
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="completed">Completed</SelectItem>
          <SelectItem value="in-progress">In Progress</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="not-started">Not Started</SelectItem>
        </SelectContent>
      </Select>

      <Select value={type} onValueChange={(val: Task["type"]) => setType(val)}>
        <SelectTrigger>
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="execution">Execution</SelectItem>
          <SelectItem value="follow-up">Follow-up</SelectItem>
        </SelectContent>
      </Select>

      <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

      <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700 rounded-2xl">
        Add Task
      </Button>
    </form>
  )
}
