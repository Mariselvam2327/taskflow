// import { useState } from "react";
// import { Plus, Search, Edit, Trash2, Clock, AlertTriangle } from "lucide-react";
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
// const mockFollowUps = [
//   {
//     id: 1,
//     project: "Website Redesign",
//     person: "Sarah Johnson",
//     description: "Review the latest mockups and provide feedback on user experience improvements",
//     priority: "high",
//     deadline: "2024-01-16",
//     status: "pending",
//     team: "Design Team"
//   },
//   {
//     id: 2,
//     project: "Marketing Campaign Q1",
//     person: "Mike Davis",
//     description: "Follow up on budget approval for social media advertising",
//     priority: "medium",
//     deadline: "2024-01-18",
//     status: "pending",
//     team: "Marketing Team"
//   },
//   {
//     id: 3,
//     project: "Client Onboarding",
//     person: "Emma Wilson",
//     description: "Check on client satisfaction and gather feedback for improvements",
//     priority: "low",
//     deadline: "2024-01-20",
//     status: "completed",
//     team: "Customer Success"
//   },
//   {
//     id: 4,
//     project: "Security Audit",
//     person: "Alex Thompson",
//     description: "Follow up on the security audit findings and implementation timeline",
//     priority: "high",
//     deadline: "2024-01-14",
//     status: "overdue",
//     team: "IT Security"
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
//     case 'pending': return 'bg-status-pending text-white';
//     case 'overdue': return 'bg-status-overdue text-white';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// const getStatusIcon = (status: string) => {
//   switch (status) {
//     case 'overdue': return <AlertTriangle className="w-4 h-4" />;
//     case 'pending': return <Clock className="w-4 h-4" />;
//     default: return null;
//   }
// };

// export default function FollowUps() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [priorityFilter, setPriorityFilter] = useState("all");
//   const [deadlineFilter, setDeadlineFilter] = useState("all");
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);

//   const filteredFollowUps = mockFollowUps.filter(followUp => {
//     const matchesSearch = followUp.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          followUp.person.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          followUp.description.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesPriority = priorityFilter === "all" || followUp.priority === priorityFilter;
//     const matchesDeadline = deadlineFilter === "all" || 
//       (deadlineFilter === "today" && followUp.deadline === "2024-01-15") ||
//       (deadlineFilter === "this-week" && new Date(followUp.deadline) <= new Date("2024-01-21")) ||
//       (deadlineFilter === "overdue" && followUp.status === "overdue");
    
//     return matchesSearch && matchesPriority && matchesDeadline;
//   });

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">Follow-Ups</h1>
//           <p className="text-muted-foreground">Track and manage follow-up tasks</p>
//         </div>
//         <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
//           <DialogTrigger asChild>
//             <Button className="bg-gradient-primary">
//               <Plus className="w-4 h-4 mr-2" />
//               Add Follow-Up
//             </Button>
//           </DialogTrigger>
//           <DialogContent className="sm:max-w-[500px]">
//             <DialogHeader>
//               <DialogTitle>Add New Follow-Up</DialogTitle>
//               <DialogDescription>
//                 Create a new follow-up task to track important actions.
//               </DialogDescription>
//             </DialogHeader>
//             <div className="grid gap-4 py-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="project" className="text-right">Project</Label>
//                 <Select>
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select project" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="website">Website Redesign</SelectItem>
//                     <SelectItem value="marketing">Marketing Campaign Q1</SelectItem>
//                     <SelectItem value="security">Security Audit</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="team" className="text-right">Team</Label>
//                 <Select>
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select team" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="design">Design Team</SelectItem>
//                     <SelectItem value="marketing">Marketing Team</SelectItem>
//                     <SelectItem value="development">Development Team</SelectItem>
//                     <SelectItem value="it">IT Security</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="person" className="text-right">Person</Label>
//                 <Select>
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select person" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="sarah">Sarah Johnson</SelectItem>
//                     <SelectItem value="mike">Mike Davis</SelectItem>
//                     <SelectItem value="emma">Emma Wilson</SelectItem>
//                     <SelectItem value="alex">Alex Thompson</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="description" className="text-right">Description</Label>
//                 <Textarea placeholder="Follow-up description..." className="col-span-3" />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="priority" className="text-right">Priority</Label>
//                 <Select>
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select priority" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="high">High</SelectItem>
//                     <SelectItem value="medium">Medium</SelectItem>
//                     <SelectItem value="low">Low</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="deadline" className="text-right">Deadline</Label>
//                 <Input type="date" className="col-span-3" />
//               </div>
//             </div>
//             <DialogFooter>
//               <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button className="bg-gradient-primary">Create Follow-Up</Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Total</p>
//                 <p className="text-2xl font-bold">{mockFollowUps.length}</p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                 <Clock className="w-4 h-4 text-primary" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">High Priority</p>
//                 <p className="text-2xl font-bold text-priority-high">
//                   {mockFollowUps.filter(f => f.priority === 'high').length}
//                 </p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-priority-high/10 flex items-center justify-center">
//                 <AlertTriangle className="w-4 h-4 text-priority-high" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Pending</p>
//                 <p className="text-2xl font-bold text-status-pending">
//                   {mockFollowUps.filter(f => f.status === 'pending').length}
//                 </p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-status-pending/10 flex items-center justify-center">
//                 <Clock className="w-4 h-4 text-status-pending" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Overdue</p>
//                 <p className="text-2xl font-bold text-status-overdue">
//                   {mockFollowUps.filter(f => f.status === 'overdue').length}
//                 </p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-status-overdue/10 flex items-center justify-center">
//                 <AlertTriangle className="w-4 h-4 text-status-overdue" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Filters */}
//       <Card className="shadow-soft">
//         <CardHeader>
//           <CardTitle className="text-lg">Filters</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//               <Input
//                 placeholder="Search follow-ups..."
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
//             <Select value={deadlineFilter} onValueChange={setDeadlineFilter}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Deadline" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Deadlines</SelectItem>
//                 <SelectItem value="today">Today</SelectItem>
//                 <SelectItem value="this-week">This Week</SelectItem>
//                 <SelectItem value="overdue">Overdue</SelectItem>
//               </SelectContent>
//             </Select>
//             <Button variant="outline" onClick={() => {
//               setSearchTerm("");
//               setPriorityFilter("all");
//               setDeadlineFilter("all");
//             }}>
//               Clear Filters
//             </Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Follow-Ups List */}
//       <div className="grid gap-4">
//         {filteredFollowUps.map((followUp) => (
//           <Card key={followUp.id} className="shadow-soft">
//             <CardContent className="p-6">
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <div className="flex items-center space-x-3 mb-2">
//                     <h3 className="text-lg font-semibold">{followUp.project}</h3>
//                     <Badge className={getPriorityColor(followUp.priority)} variant="secondary">
//                       {followUp.priority}
//                     </Badge>
//                     <Badge className={getStatusColor(followUp.status)} variant="secondary">
//                       <div className="flex items-center space-x-1">
//                         {getStatusIcon(followUp.status)}
//                         <span>{followUp.status}</span>
//                       </div>
//                     </Badge>
//                   </div>
//                   <p className="text-muted-foreground mb-3">{followUp.description}</p>
//                   <div className="flex items-center space-x-4 text-sm text-muted-foreground">
//                     <span><strong>Person:</strong> {followUp.person}</span>
//                     <span><strong>Team:</strong> {followUp.team}</span>
//                     <span><strong>Deadline:</strong> {followUp.deadline}</span>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   <Button variant="ghost" size="sm">
//                     <Edit className="w-4 h-4" />
//                   </Button>
//                   <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
//                     <Trash2 className="w-4 h-4" />
//                   </Button>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }







// import { useState } from "react";
// import { Plus, Search, Edit, Trash2, Clock, AlertTriangle } from "lucide-react";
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

// // Initial mock data
// const initialFollowUps = [
//   {
//     id: 1,
//     project: "Website Redesign",
//     person: "Sarah Johnson",
//     description: "Review the latest mockups and provide feedback on user experience improvements",
//     priority: "high",
//     deadline: "2024-01-16",
//     status: "pending",
//     team: "Design Team"
//   },
//   {
//     id: 2,
//     project: "Marketing Campaign Q1",
//     person: "Mike Davis",
//     description: "Follow up on budget approval for social media advertising",
//     priority: "medium",
//     deadline: "2024-01-18",
//     status: "pending",
//     team: "Marketing Team"
//   },
//   {
//     id: 3,
//     project: "Client Onboarding",
//     person: "Emma Wilson",
//     description: "Check on client satisfaction and gather feedback for improvements",
//     priority: "low",
//     deadline: "2024-01-20",
//     status: "completed",
//     team: "Customer Success"
//   },
//   {
//     id: 4,
//     project: "Security Audit",
//     person: "Alex Thompson",
//     description: "Follow up on the security audit findings and implementation timeline",
//     priority: "high",
//     deadline: "2024-01-14",
//     status: "overdue",
//     team: "IT Security"
//   },
// ];

// const getPriorityColor = (priority: string) => {
//   switch (priority) {
//     case 'high': return 'bg-red-500 text-white';
//     case 'medium': return 'bg-yellow-500 text-white';
//     case 'low': return 'bg-green-500 text-white';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// const getStatusColor = (status: string) => {
//   switch (status) {
//     case 'completed': return 'bg-green-500 text-white';
//     case 'pending': return 'bg-yellow-500 text-white';
//     case 'overdue': return 'bg-red-500 text-white';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// const getStatusIcon = (status: string) => {
//   switch (status) {
//     case 'overdue': return <AlertTriangle className="w-4 h-4" />;
//     case 'pending': return <Clock className="w-4 h-4" />;
//     default: return null;
//   }
// };

// export default function FollowUps() {
//   const [followUps, setFollowUps] = useState(initialFollowUps);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [priorityFilter, setPriorityFilter] = useState("all");
//   const [deadlineFilter, setDeadlineFilter] = useState("all");
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [selectedFollowUp, setSelectedFollowUp] = useState(null);
//   const [editForm, setEditForm] = useState({
//     project: "",
//     team: "",
//     person: "",
//     description: "",
//     priority: "",
//     deadline: "",
//     status: ""
//   });
//   const [addForm, setAddForm] = useState({
//     project: "",
//     team: "",
//     person: "",
//     description: "",
//     priority: "",
//     deadline: "",
//     status: "pending"
//   });

//   const filteredFollowUps = followUps.filter(followUp => {
//     const matchesSearch = followUp.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          followUp.person.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          followUp.description.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesPriority = priorityFilter === "all" || followUp.priority === priorityFilter;
//     const matchesDeadline = deadlineFilter === "all" || 
//       (deadlineFilter === "today" && followUp.deadline === "2024-01-15") ||
//       (deadlineFilter === "this-week" && new Date(followUp.deadline) <= new Date("2024-01-21")) ||
//       (deadlineFilter === "overdue" && followUp.status === "overdue");
    
//     return matchesSearch && matchesPriority && matchesDeadline;
//   });

//   // Handle Add Follow-Up
//   const handleAddSubmit = () => {
//     const newFollowUp = {
//       id: followUps.length + 1,
//       ...addForm
//     };
//     setFollowUps([...followUps, newFollowUp]);
//     setAddForm({
//       project: "",
//       team: "",
//       person: "",
//       description: "",
//       priority: "",
//       deadline: "",
//       status: "pending"
//     });
//     setIsAddModalOpen(false);
//   };

//   // Handle Edit Follow-Up
//   const handleEditClick = (followUp) => {
//     setSelectedFollowUp(followUp);
//     setEditForm({
//       project: followUp.project,
//       team: followUp.team,
//       person: followUp.person,
//       description: followUp.description,
//       priority: followUp.priority,
//       deadline: followUp.deadline,
//       status: followUp.status
//     });
//     setIsEditModalOpen(true);
//   };

//   const handleEditSubmit = () => {
//     setFollowUps(followUps.map(f => 
//       f.id === selectedFollowUp.id ? { ...f, ...editForm } : f
//     ));
//     setIsEditModalOpen(false);
//     setSelectedFollowUp(null);
//   };

//   // Handle Delete Follow-Up
//   const handleDeleteClick = (followUp) => {
//     setSelectedFollowUp(followUp);
//     setIsDeleteModalOpen(true);
//   };

//   const handleDeleteConfirm = () => {
//     setFollowUps(followUps.filter(f => f.id !== selectedFollowUp.id));
//     setIsDeleteModalOpen(false);
//     setSelectedFollowUp(null);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">Follow-Ups</h1>
//           <p className="text-muted-foreground">Track and manage follow-up tasks</p>
//         </div>
//         <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
//           <DialogTrigger asChild>
//             <Button className="bg-gradient-primary">
//               <Plus className="w-4 h-4 mr-2" />
//               Add Follow-Up
//             </Button>
//           </DialogTrigger>
//           <DialogContent className="sm:max-w-[500px]">
//             <DialogHeader>
//               <DialogTitle>Add New Follow-Up</DialogTitle>
//               <DialogDescription>
//                 Create a new follow-up task to track important actions.
//               </DialogDescription>
//             </DialogHeader>
//             <div className="grid gap-4 py-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="project" className="text-right">Project</Label>
//                 <Select 
//                   value={addForm.project} 
//                   onValueChange={(value) => setAddForm({ ...addForm, project: value })}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select project" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Website Redesign">Website Redesign</SelectItem>
//                     <SelectItem value="Marketing Campaign Q1">Marketing Campaign Q1</SelectItem>
//                     <SelectItem value="Security Audit">Security Audit</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="team" className="text-right">Team</Label>
//                 <Select 
//                   value={addForm.team} 
//                   onValueChange={(value) => setAddForm({ ...addForm, team: value })}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select team" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Design Team">Design Team</SelectItem>
//                     <SelectItem value="Marketing Team">Marketing Team</SelectItem>
//                     <SelectItem value="Development Team">Development Team</SelectItem>
//                     <SelectItem value="IT Security">IT Security</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="person" className="text-right">Person</Label>
//                 <Select 
//                   value={addForm.person} 
//                   onValueChange={(value) => setAddForm({ ...addForm, person: value })}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select person" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
//                     <SelectItem value="Mike Davis">Mike Davis</SelectItem>
//                     <SelectItem value="Emma Wilson">Emma Wilson</SelectItem>
//                     <SelectItem value="Alex Thompson">Alex Thompson</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="description" className="text-right">Description</Label>
//                 <Textarea 
//                   placeholder="Follow-up description..." 
//                   className="col-span-3" 
//                   value={addForm.description}
//                   onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="priority" className="text-right">Priority</Label>
//                 <Select 
//                   value={addForm.priority} 
//                   onValueChange={(value) => setAddForm({ ...addForm, priority: value })}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select priority" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="high">High</SelectItem>
//                     <SelectItem value="medium">Medium</SelectItem>
//                     <SelectItem value="low">Low</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="deadline" className="text-right">Deadline</Label>
//                 <Input 
//                   type="date" 
//                   className="col-span-3" 
//                   value={addForm.deadline}
//                   onChange={(e) => setAddForm({ ...addForm, deadline: e.target.value })}
//                 />
//               </div>
//             </div>
//             <DialogFooter>
//               <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button className="bg-gradient-primary" onClick={handleAddSubmit}>
//                 Create Follow-Up
//               </Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>
//       </div>

//       {/* Summary Cards
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Total</p>
//                 <p className="text-2xl font-bold">{followUps.length}</p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                 <Clock className="w-4 h-4 text-primary" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">High Priority</p>
//                 <p className="text-2xl font-bold text-red-500">
//                   {followUps.filter(f => f.priority === 'high').length}
//                 </p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
//                 <AlertTriangle className="w-4 h-4 text-red-500" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Pending</p>
//                 <p className="text-2xl font-bold text-yellow-500">
//                   {followUps.filter(f => f.status === 'pending').length}
//                 </p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center">
//                 <Clock className="w-4 h-4 text-yellow-500" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Overdue</p>
//                 <p className="text-2xl font-bold text-red-500">
//                   {followUps.filter(f => f.status === 'overdue').length}
//                 </p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
//                 <AlertTriangle className="w-4 h-4 text-red-500" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div> */}

//       {/* Filters */}
//       <Card className="shadow-soft">
//         <CardHeader>
//           <CardTitle className="text-lg">Filters</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//               <Input
//                 placeholder="Search follow-ups..."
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
//             <Select value={deadlineFilter} onValueChange={setDeadlineFilter}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Deadline" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Deadlines</SelectItem>
//                 <SelectItem value="today">Today</SelectItem>
//                 <SelectItem value="this-week">This Week</SelectItem>
//                 <SelectItem value="overdue">Overdue</SelectItem>
//               </SelectContent>
//             </Select>
//             <Button variant="outline" onClick={() => {
//               setSearchTerm("");
//               setPriorityFilter("all");
//               setDeadlineFilter("all");
//             }}>
//               Clear Filters
//             </Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Follow-Ups List */}
//       <div className="grid gap-4">
//         {filteredFollowUps.map((followUp) => (
//           <Card key={followUp.id} className="shadow-soft">
//             <CardContent className="p-6">
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <div className="flex items-center space-x-3 mb-2">
//                     <h3 className="text-lg font-semibold">{followUp.project}</h3>
//                     <Badge className={getPriorityColor(followUp.priority)} variant="secondary">
//                       {followUp.priority}
//                     </Badge>
//                     <Badge className={getStatusColor(followUp.status)} variant="secondary">
//                       <div className="flex items-center space-x-1">
//                         {getStatusIcon(followUp.status)}
//                         <span>{followUp.status}</span>
//                       </div>
//                     </Badge>
//                   </div>
//                   <p className="text-muted-foreground mb-3">{followUp.description}</p>
//                   <div className="flex items-center space-x-4 text-sm text-muted-foreground">
//                     <span><strong>Person:</strong> {followUp.person}</span>
//                     <span><strong>Team:</strong> {followUp.team}</span>
//                     <span><strong>Deadline:</strong> {followUp.deadline}</span>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   <Button 
//                     variant="ghost" 
//                     size="sm" 
//                     onClick={() => handleEditClick(followUp)}
//                   >
//                     <Edit className="w-4 h-4" />
//                   </Button>
//                   <Button 
//                     variant="ghost" 
//                     size="sm" 
//                     className="text-destructive hover:text-destructive"
//                     onClick={() => handleDeleteClick(followUp)}
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </Button>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       {/* Edit Follow-Up Modal */}
//       <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
//         <DialogContent className="sm:max-w-[500px]">
//           <DialogHeader>
//             <DialogTitle>Edit Follow-Up</DialogTitle>
//             <DialogDescription>
//               Update the details of the selected follow-up task.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid gap-4 py-4">
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="project" className="text-right">Project</Label>
//               <Select 
//                 value={editForm.project} 
//                 onValueChange={(value) => setEditForm({ ...editForm, project: value })}
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select project" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="Website Redesign">Website Redesign</SelectItem>
//                   <SelectItem value="Marketing Campaign Q1">Marketing Campaign Q1</SelectItem>
//                   <SelectItem value="Security Audit">Security Audit</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="team" className="text-right">Team</Label>
//               <Select 
//                 value={editForm.team} 
//                 onValueChange={(value) => setEditForm({ ...editForm, team: value })}
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select team" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="Design Team">Design Team</SelectItem>
//                   <SelectItem value="Marketing Team">Marketing Team</SelectItem>
//                   <SelectItem value="Development Team">Development Team</SelectItem>
//                   <SelectItem value="IT Security">IT Security</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="person" className="text-right">Person</Label>
//               <Select 
//                 value={editForm.person} 
//                 onValueChange={(value) => setEditForm({ ...editForm, person: value })}
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select person" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
//                   <SelectItem value="Mike Davis">Mike Davis</SelectItem>
//                   <SelectItem value="Emma Wilson">Emma Wilson</SelectItem>
//                   <SelectItem value="Alex Thompson">Alex Thompson</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="description" className="text-right">Description</Label>
//               <Textarea 
//                 placeholder="Follow-up description..." 
//                 className="col-span-3" 
//                 value={editForm.description}
//                 onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="priority" className="text-right">Priority</Label>
//               <Select 
//                 value={editForm.priority} 
//                 onValueChange={(value) => setEditForm({ ...editForm, priority: value })}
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
//               <Label htmlFor="deadline" className="text-right">Deadline</Label>
//               <Input 
//                 type="date" 
//                 className="col-span-3" 
//                 value={editForm.deadline}
//                 onChange={(e) => setEditForm({ ...editForm, deadline: e.target.value })}
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="status" className="text-right">Status</Label>
//               <Select 
//                 value={editForm.status} 
//                 onValueChange={(value) => setEditForm({ ...editForm, status: value })}
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select status" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="completed">Completed</SelectItem>
//                   <SelectItem value="pending">Pending</SelectItem>
//                   <SelectItem value="overdue">Overdue</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
//               Cancel
//             </Button>
//             <Button className="bg-gradient-primary" onClick={handleEditSubmit}>
//               Save Changes
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Delete Follow-Up Modal */}
//       <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
//         <DialogContent className="sm:max-w-[425px]">
//           <DialogHeader>
//             <DialogTitle>Delete Follow-Up</DialogTitle>
//             <DialogDescription>
//               Are you sure you want to delete the follow-up task for "{selectedFollowUp?.project}"? This action cannot be undone.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
//               Cancel
//             </Button>
//             <Button 
//               className="bg-destructive text-destructive-foreground" 
//               onClick={handleDeleteConfirm}
//             >
//               Delete
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }







import { useState } from "react";
import { Plus, Search, Edit, Trash2, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Initial mock data
const initialFollowUps = [
  { id: 1, project: "Website Redesign", person: "Sarah Johnson", description: "Review the latest mockups", priority: "high", deadline: "2024-01-16", status: "pending", team: "Design Team" },
  { id: 2, project: "Marketing Campaign Q1", person: "Mike Davis", description: "Follow up on budget approval", priority: "medium", deadline: "2024-01-18", status: "pending", team: "Marketing Team" },
  { id: 3, project: "Client Onboarding", person: "Emma Wilson", description: "Check on client satisfaction", priority: "low", deadline: "2024-01-20", status: "completed", team: "Customer Success" },
  { id: 4, project: "Security Audit", person: "Alex Thompson", description: "Follow up on audit findings", priority: "high", deadline: "2024-01-14", status: "overdue", team: "IT Security" },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-red-500 text-white';
    case 'medium': return 'bg-yellow-500 text-white';
    case 'low': return 'bg-green-500 text-white';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed': return 'bg-green-500 text-white';
    case 'pending': return 'bg-yellow-500 text-white';
    case 'overdue': return 'bg-red-500 text-white';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'overdue': return <AlertTriangle className="w-4 h-4" />;
    case 'pending': return <Clock className="w-4 h-4" />;
    default: return null;
  }
};

export default function FollowUps({ projects, persons, teams }) {
  const [followUps, setFollowUps] = useState(initialFollowUps);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [deadlineFilter, setDeadlineFilter] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedFollowUp, setSelectedFollowUp] = useState(null);
  const [editForm, setEditForm] = useState({
    project: "",
    team: "",
    person: "",
    description: "",
    priority: "",
    deadline: "",
    status: ""
  });
  const [addForm, setAddForm] = useState({
    project: "",
    team: "",
    person: "",
    description: "",
    priority: "",
    deadline: "",
    status: "pending"
  });

  const filteredFollowUps = followUps.filter(followUp => {
    const matchesSearch = followUp.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         followUp.person.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         followUp.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === "all" || followUp.priority === priorityFilter;
    const matchesDeadline = deadlineFilter === "all" || 
      (deadlineFilter === "today" && followUp.deadline === "2024-01-15") ||
      (deadlineFilter === "this-week" && new Date(followUp.deadline) <= new Date("2024-01-21")) ||
      (deadlineFilter === "overdue" && followUp.status === "overdue");
    
    return matchesSearch && matchesPriority && matchesDeadline;
  });

  const handleAddSubmit = () => {
    const newFollowUp = {
      id: followUps.length + 1,
      ...addForm
    };
    setFollowUps([...followUps, newFollowUp]);
    setAddForm({
      project: "",
      team: "",
      person: "",
      description: "",
      priority: "",
      deadline: "",
      status: "pending"
    });
    setIsAddModal