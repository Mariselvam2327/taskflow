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

// // ✅ initial mock data
// const initialTasks = [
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
// ];

// const getPriorityColor = (priority: string) => {
//   switch (priority) {
//     case "high": return "bg-priority-high text-white";
//     case "medium": return "bg-priority-medium text-white";
//     case "low": return "bg-priority-low text-white";
//     default: return "bg-muted text-muted-foreground";
//   }
// };

// const getStatusColor = (status: string) => {
//   switch (status) {
//     case "completed": return "bg-status-completed text-white";
//     case "in-progress": return "bg-status-progress text-white";
//     case "pending": return "bg-status-pending text-white";
//     case "not-started": return "bg-muted text-muted-foreground";
//     default: return "bg-muted text-muted-foreground";
//   }
// };

// export default function Tasks() {
//   const [tasks, setTasks] = useState(initialTasks);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [priorityFilter, setPriorityFilter] = useState("all");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [typeFilter, setTypeFilter] = useState("all");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState<any>(null);

//   // ✅ Form state (used for add & edit)
//   const [formData, setFormData] = useState<any>({
//     name: "",
//     project: "",
//     description: "",
//     priority: "",
//     assignedTo: "",
//     type: "",
//     dueDate: "",
//   });

//   const handleOpenAdd = () => {
//     setEditingTask(null); // not editing
//     setFormData({
//       name: "",
//       project: "",
//       description: "",
//       priority: "",
//       assignedTo: "",
//       type: "",
//       dueDate: "",
//     });
//     setIsModalOpen(true);
//   };

//   const handleOpenEdit = (task: any) => {
//     setEditingTask(task);
//     setFormData(task);
//     setIsModalOpen(true);
//   };

//   const handleSave = () => {
//     if (editingTask) {
//       // ✅ Update existing task
//       setTasks(tasks.map(t => (t.id === editingTask.id ? { ...t, ...formData } : t)));
//     } else {
//       // ✅ Add new task
//       const newTask = { ...formData, id: Date.now(), attachments: 0, status: "not-started" };
//       setTasks([...tasks, newTask]);
//     }
//     setIsModalOpen(false);
//   };

//   const handleDelete = (id: number) => {
//     setTasks(tasks.filter(t => t.id !== id));
//   };

//   // ✅ Filters
//   const filteredTasks = tasks.filter(task => {
//     const matchesSearch =
//       task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       task.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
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
//           <Button className="bg-gradient-primary" onClick={handleOpenAdd}>
//             <Plus className="w-4 h-4 mr-2" />
//             Add Task
//           </Button>
//         </div>
//       </div>

//       {/* Task Dialog (Add/Edit) */}
//       <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//         <DialogContent className="sm:max-w-[500px]">
//           <DialogHeader>
//             <DialogTitle>{editingTask ? "Edit Task" : "Add New Task"}</DialogTitle>
//             <DialogDescription>
//               {editingTask ? "Update the task details." : "Create a new task and assign it."}
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid gap-4 py-4">
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label className="text-right">Name</Label>
//               <Input
//                 value={formData.name}
//                 onChange={e => setFormData({ ...formData, name: e.target.value })}
//                 className="col-span-3"
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label className="text-right">Project</Label>
//               <Input
//                 value={formData.project}
//                 onChange={e => setFormData({ ...formData, project: e.target.value })}
//                 className="col-span-3"
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label className="text-right">Description</Label>
//               <Textarea
//                 value={formData.description}
//                 onChange={e => setFormData({ ...formData, description: e.target.value })}
//                 className="col-span-3"
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label className="text-right">Priority</Label>
//               <Select
//                 value={formData.priority}
//                 onValueChange={v => setFormData({ ...formData, priority: v })}
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select priority" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="high">High</SelectItem>
//                   <SelectItem value="medium">Medium</SelectItem>
//                   <SelectItem value="low">Low</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label className="text-right">Assigned To</Label>
//               <Input
//                 value={formData.assignedTo}
//                 onChange={e => setFormData({ ...formData, assignedTo: e.target.value })}
//                 className="col-span-3"
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label className="text-right">Type</Label>
//               <Select
//                 value={formData.type}
//                 onValueChange={v => setFormData({ ...formData, type: v })}
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="execution">Execution</SelectItem>
//                   <SelectItem value="follow-up">Follow-up</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label className="text-right">Due Date</Label>
//               <Input
//                 type="date"
//                 value={formData.dueDate}
//                 onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
//                 className="col-span-3"
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsModalOpen(false)}>
//               Cancel
//             </Button>
//             <Button className="bg-gradient-primary" onClick={handleSave}>
//               {editingTask ? "Save Changes" : "Create Task"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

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
//                       {task.status.replace("-", " ")}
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
//                       <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(task)}>
//                         <Edit className="w-4 h-4" />
//                       </Button>
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         className="text-destructive hover:text-destructive"
//                         onClick={() => handleDelete(task.id)}
//                       >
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
