// import { useState } from "react";
// import { Plus, Calendar as CalendarIcon, Clock, Users, ChevronLeft, ChevronRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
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
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { 
//   Select, 
//   SelectContent, 
//   SelectItem, 
//   SelectTrigger, 
//   SelectValue 
// } from "@/components/ui/select";

// // Mock data
// const mockMeetings = [
//   {
//     id: 1,
//     title: "Weekly Team Standup",
//     description: "Regular team sync and progress updates",
//     startTime: "09:00",
//     endTime: "09:30",
//     priority: "medium",
//     participants: ["John Doe", "Sarah Smith", "Mike Johnson"],
//     date: "2024-01-15"
//   },
//   {
//     id: 2,
//     title: "Client Presentation",
//     description: "Present Q4 results to key stakeholders",
//     startTime: "14:00",
//     endTime: "15:30",
//     priority: "high",
//     participants: ["Emma Davis", "Alex Thompson"],
//     date: "2024-01-15"
//   },
//   {
//     id: 3,
//     title: "Project Review Meeting",
//     description: "Review current project status and next steps",
//     startTime: "16:00",
//     endTime: "17:00",
//     priority: "medium",
//     participants: ["Team Lead", "QA Team"],
//     date: "2024-01-16"
//   },
//   {
//     id: 4,
//     title: "Budget Planning Session",
//     description: "Plan budget allocation for Q1 2024",
//     startTime: "10:00",
//     endTime: "11:30",
//     priority: "high",
//     participants: ["Finance Team", "Department Heads"],
//     date: "2024-01-17"
//   },
// ];

// const mockStats = {
//   totalMeetings: 24,
//   highPriority: 8,
//   mediumPriority: 12,
//   lowPriority: 4
// };

// const getPriorityColor = (priority: string) => {
//   switch (priority) {
//     case 'high': return 'bg-priority-high text-white';
//     case 'medium': return 'bg-priority-medium text-white';
//     case 'low': return 'bg-priority-low text-white';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// export default function Calendar() {
//   const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
//   const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
//   const [currentDate, setCurrentDate] = useState(new Date());

//   const todayMeetings = mockMeetings.filter(meeting => meeting.date === "2024-01-15");
//   const upcomingMeetings = mockMeetings.filter(meeting => new Date(meeting.date) > new Date("2024-01-15"));

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">Calendar</h1>
//           <p className="text-muted-foreground">Manage your meetings and schedule</p>
//         </div>
//         <Dialog open={isScheduleModalOpen} onOpenChange={setIsScheduleModalOpen}>
//           <DialogTrigger asChild>
//             <Button className="bg-gradient-primary">
//               <Plus className="w-4 h-4 mr-2" />
//               Schedule Meeting
//             </Button>
//           </DialogTrigger>
//           <DialogContent className="sm:max-w-[500px]">
//             <DialogHeader>
//               <DialogTitle>Schedule New Meeting</DialogTitle>
//               <DialogDescription>
//                 Create a new meeting and invite participants.
//               </DialogDescription>
//             </DialogHeader>
//             <div className="grid gap-4 py-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="title" className="text-right">Title</Label>
//                 <Input placeholder="Meeting title" className="col-span-3" />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="description" className="text-right">Description</Label>
//                 <Textarea placeholder="Meeting description..." className="col-span-3" />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="date" className="text-right">Date</Label>
//                 <Input type="date" className="col-span-3" />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="startTime" className="text-right">Start</Label>
//                   <Input type="time" className="col-span-3" />
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="endTime" className="text-right">End</Label>
//                   <Input type="time" className="col-span-3" />
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="participants" className="text-right">Participants</Label>
//                 <Select>
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select participants" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="john">John Doe</SelectItem>
//                     <SelectItem value="sarah">Sarah Smith</SelectItem>
//                     <SelectItem value="mike">Mike Johnson</SelectItem>
//                     <SelectItem value="emma">Emma Davis</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//             <DialogFooter>
//               <Button variant="outline" onClick={() => setIsScheduleModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button className="bg-gradient-primary">Schedule Meeting</Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>
//       </div>

//       {/* View Controls */}
//       <Card className="shadow-soft">
//         <CardContent className="p-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-4">
//               <div className="flex items-center space-x-2">
//                 <Button variant="ghost" size="sm">
//                   <ChevronLeft className="w-4 h-4" />
//                 </Button>
//                 <h2 className="text-lg font-semibold">January 2024</h2>
//                 <Button variant="ghost" size="sm">
//                   <ChevronRight className="w-4 h-4" />
//                 </Button>
//               </div>
//             </div>
//             <div className="flex space-x-2">
//               <Button 
//                 variant={viewMode === 'month' ? 'default' : 'outline'} 
//                 size="sm"
//                 onClick={() => setViewMode('month')}
//               >
//                 Month
//               </Button>
//               <Button 
//                 variant={viewMode === 'week' ? 'default' : 'outline'} 
//                 size="sm"
//                 onClick={() => setViewMode('week')}
//               >
//                 Week
//               </Button>
//               <Button 
//                 variant={viewMode === 'day' ? 'default' : 'outline'} 
//                 size="sm"
//                 onClick={() => setViewMode('day')}
//               >
//                 Day
//               </Button>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Monthly Summary */}
//       <Card className="shadow-soft">
//         <CardHeader>
//           <CardTitle>Monthly Summary</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div className="text-center p-4 rounded-lg bg-muted/50">
//               <div className="text-2xl font-bold text-foreground">{mockStats.totalMeetings}</div>
//               <div className="text-sm text-muted-foreground">Total Meetings</div>
//             </div>
//             <div className="text-center p-4 rounded-lg bg-priority-high/10">
//               <div className="text-2xl font-bold text-priority-high">{mockStats.highPriority}</div>
//               <div className="text-sm text-muted-foreground">High Priority</div>
//             </div>
//             <div className="text-center p-4 rounded-lg bg-priority-medium/10">
//               <div className="text-2xl font-bold text-priority-medium">{mockStats.mediumPriority}</div>
//               <div className="text-sm text-muted-foreground">Medium Priority</div>
//             </div>
//             <div className="text-center p-4 rounded-lg bg-priority-low/10">
//               <div className="text-2xl font-bold text-priority-low">{mockStats.lowPriority}</div>
//               <div className="text-sm text-muted-foreground">Low Priority</div>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Meeting Lists */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Today's Meetings */}
//         <Card className="shadow-soft">
//           <CardHeader>
//             <CardTitle>Today's Meetings</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               {todayMeetings.length > 0 ? (
//                 todayMeetings.map((meeting) => (
//                   <div key={meeting.id} className="p-4 border rounded-lg">
//                     <div className="flex items-start justify-between mb-2">
//                       <h4 className="font-medium">{meeting.title}</h4>
//                       <Badge className={getPriorityColor(meeting.priority)} variant="secondary">
//                         {meeting.priority}
//                       </Badge>
//                     </div>
//                     <p className="text-sm text-muted-foreground mb-3">{meeting.description}</p>
//                     <div className="flex items-center justify-between text-sm">
//                       <div className="flex items-center text-muted-foreground">
//                         <Clock className="w-4 h-4 mr-1" />
//                         {meeting.startTime} - {meeting.endTime}
//                       </div>
//                       <div className="flex items-center text-muted-foreground">
//                         <Users className="w-4 h-4 mr-1" />
//                         {meeting.participants.length} participants
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="text-center py-8 text-muted-foreground">
//                   <CalendarIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
//                   <p>No meetings scheduled for today</p>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Upcoming Meetings */}
//         <Card className="shadow-soft">
//           <CardHeader>
//             <CardTitle>Upcoming Meetings</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               {upcomingMeetings.map((meeting) => (
//                 <div key={meeting.id} className="p-4 border rounded-lg">
//                   <div className="flex items-start justify-between mb-2">
//                     <h4 className="font-medium">{meeting.title}</h4>
//                     <Badge className={getPriorityColor(meeting.priority)} variant="secondary">
//                       {meeting.priority}
//                     </Badge>
//                   </div>
//                   <p className="text-sm text-muted-foreground mb-3">{meeting.description}</p>
//                   <div className="flex items-center justify-between text-sm">
//                     <div className="flex items-center text-muted-foreground">
//                       <CalendarIcon className="w-4 h-4 mr-1" />
//                       {meeting.date}
//                     </div>
//                     <div className="flex items-center text-muted-foreground">
//                       <Clock className="w-4 h-4 mr-1" />
//                       {meeting.startTime} - {meeting.endTime}
//                     </div>
//                   </div>
//                   <div className="mt-2 flex items-center text-sm text-muted-foreground">
//                     <Users className="w-4 h-4 mr-1" />
//                     {meeting.participants.join(', ')}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }