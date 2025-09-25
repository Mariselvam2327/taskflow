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







import { useState } from "react";
import { Plus, Calendar as CalendarIcon, Clock, Users, ChevronLeft, ChevronRight, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

// Initial mock data
const initialMeetings = [
  {
    id: 1,
    title: "Weekly Team Standup",
    description: "Regular team sync and progress updates",
    startTime: "09:00",
    endTime: "09:30",
    priority: "medium",
    participants: ["John Doe", "Sarah Smith", "Mike Johnson"],
    date: "2024-01-15"
  },
  {
    id: 2,
    title: "Client Presentation",
    description: "Present Q4 results to key stakeholders",
    startTime: "14:00",
    endTime: "15:30",
    priority: "high",
    participants: ["Emma Davis", "Alex Thompson"],
    date: "2024-01-15"
  },
  {
    id: 3,
    title: "Project Review Meeting",
    description: "Review current project status and next steps",
    startTime: "16:00",
    endTime: "17:00",
    priority: "medium",
    participants: ["Team Lead", "QA Team"],
    date: "2024-01-16"
  },
  {
    id: 4,
    title: "Budget Planning Session",
    description: "Plan budget allocation for Q1 2024",
    startTime: "10:00",
    endTime: "11:30",
    priority: "high",
    participants: ["Finance Team", "Department Heads"],
    date: "2024-01-17"
  },
];

const initialStats = {
  totalMeetings: 24,
  highPriority: 8,
  mediumPriority: 12,
  lowPriority: 4
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-red-500 text-white';
    case 'medium': return 'bg-yellow-500 text-white';
    case 'low': return 'bg-green-500 text-white';
    default: return 'bg-gray-500 text-white';
  }
};

// Utility function to generate calendar days for a month
const getCalendarDays = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  const days = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  
  // Add days of the month
  for (let i = 1; i <= lastDate; i++) {
    days.push(new Date(year, month, i));
  }
  
  return days;
};

// Utility function to get week range
const getWeekRange = (date) => {
  const start = new Date(date);
  const day = start.getDay();
  const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Adjust to Monday
  start.setDate(diff);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start, end };
};

export default function Calendar() {
  const [viewMode, setViewMode] = useState('month');
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 15)); // Set to January 2024
  const [meetings, setMeetings] = useState(initialMeetings);
  const [stats] = useState(initialStats);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [scheduleForm, setScheduleForm] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    priority: "",
    participants: ""
  });
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    priority: "",
    participants: ""
  });

  // Navigation handlers
  const handlePrev = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setDate(newDate.getDate() - 1);
    }
    setCurrentDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setDate(newDate.getDate() + 1);
    }
    setCurrentDate(newDate);
  };

  // Format date for display
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const formatWeekRange = (start, end) => {
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  // Filter meetings by date
  const getMeetingsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return meetings.filter(meeting => meeting.date === dateStr);
  };

  // Handle Schedule Meeting
  const handleScheduleSubmit = () => {
    const newMeeting = {
      id: meetings.length + 1,
      ...scheduleForm,
      participants: [scheduleForm.participants] // Store as array for consistency
    };
    setMeetings([...meetings, newMeeting]);
    setScheduleForm({
      title: "",
      description: "",
      date: "",
      startTime: "",
      endTime: "",
      priority: "",
      participants: []
    });
    setIsScheduleModalOpen(false);
  };

  // Handle Edit Meeting
  const handleEditClick = (meeting) => {
    setSelectedMeeting(meeting);
    setEditForm({
      title: meeting.title,
      description: meeting.description,
      date: meeting.date,
      startTime: meeting.startTime,
      endTime: meeting.endTime,
      priority: meeting.priority,
      participants: meeting.participants[0] || ""
    });
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = () => {
    setMeetings(meetings.map(m => 
      m.id === selectedMeeting.id ? { ...m, ...editForm, participants: [editForm.participants] } : m
    ));
    setIsEditModalOpen(false);
    setSelectedMeeting(null);
  };

  // Handle Delete Meeting
  const handleDeleteClick = (meeting) => {
    setSelectedMeeting(meeting);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    setMeetings(meetings.filter(m => m.id !== selectedMeeting.id));
    setIsDeleteModalOpen(false);
    setSelectedMeeting(null);
  };

  // Render Month View
  const renderMonthView = () => {
    const days = getCalendarDays(currentDate);
    return (
      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-semibold text-sm text-muted-foreground">
            {day}
          </div>
        ))}
        {days.map((day, index) => (
          <div
            key={index}
            className={`p-2 border rounded-lg min-h-[120px] ${
              day ? 'bg-white' : 'bg-gray-100'
            } ${day && day.toDateString() === new Date().toDateString() ? 'border-primary' : ''}`}
          >
            {day && (
              <>
                <div className="text-sm font-medium">{day.getDate()}</div>
                <div className="mt-1 space-y-1">
                  {getMeetingsForDate(day).map(meeting => (
                    <div
                      key={meeting.id}
                      className="p-1 bg-gray-50 rounded text-xs cursor-pointer hover:bg-gray-100"
                      onClick={() => handleEditClick(meeting)}
                    >
                      <div className="font-medium">{meeting.startTime} {meeting.title}</div>
                      <Badge className={getPriorityColor(meeting.priority)} variant="secondary">
                        {meeting.priority}
                      </Badge>
                      <div className="flex space-x-1 mt-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => { e.stopPropagation(); handleEditClick(meeting); }}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={(e) => { e.stopPropagation(); handleDeleteClick(meeting); }}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    );
  };

  // Render Week View
  const renderWeekView = () => {
    const { start, end } = getWeekRange(currentDate);
    const days = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      days.push(new Date(d));
    }
    return (
      <div className="space-y-4">
        {days.map(day => (
          <div key={day.toISOString()} className="border rounded-lg p-4">
            <h3 className="text-lg font-semibold">
              {day.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </h3>
            <div className="mt-2 space-y-2">
              {getMeetingsForDate(day).length > 0 ? (
                getMeetingsForDate(day).map(meeting => (
                  <div key={meeting.id} className="p-2 bg-gray-50 rounded flex justify-between items-start">
                    <div>
                      <div className="font-medium">{meeting.title}</div>
                      <p className="text-sm text-muted-foreground">{meeting.description}</p>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <Clock className="w-4 h-4 mr-1" />
                        {meeting.startTime} - {meeting.endTime}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <Users className="w-4 h-4 mr-1" />
                        {meeting.participants.join(', ')}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Badge className={getPriorityColor(meeting.priority)} variant="secondary">
                        {meeting.priority}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditClick(meeting)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteClick(meeting)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No meetings scheduled</p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Render Day View
  const renderDayView = () => {
    const meetingsToday = getMeetingsForDate(currentDate);
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </h3>
        <div className="relative h-[600px] border rounded-lg p-4">
          {/* Timeline grid */}
          {Array.from({ length: 24 }).map((_, hour) => (
            <div
              key={hour}
              className="absolute w-full border-t border-gray-200 text-xs text-muted-foreground"
              style={{ top: `${(hour / 24) * 100}%`, height: `${100 / 24}%` }}
            >
              {hour}:00
            </div>
          ))}
          {meetingsToday.map(meeting => {
            const startHour = parseInt(meeting.startTime.split(':')[0]);
            const startMinute = parseInt(meeting.startTime.split(':')[1]);
            const endHour = parseInt(meeting.endTime.split(':')[0]);
            const endMinute = parseInt(meeting.endTime.split(':')[1]);
            const startPercent = ((startHour * 60 + startMinute) / (24 * 60)) * 100;
            const durationPercent = ((endHour * 60 + endMinute - (startHour * 60 + startMinute)) / (24 * 60)) * 100;
            return (
              <div
                key={meeting.id}
                className="absolute left-12 right-4 p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100"
                style={{ top: `${startPercent}%`, height: `${durationPercent}%` }}
              >
                <div className="font-medium">{meeting.title}</div>
                <p className="text-xs text-muted-foreground">{meeting.description}</p>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <Users className="w-3 h-3 mr-1" />
                  {meeting.participants.join(', ')}
                </div>
                <div className="flex space-x-1 mt-1">
                  <Badge className={getPriorityColor(meeting.priority)} variant="secondary">
                    {meeting.priority}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditClick(meeting)}
                  >
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDeleteClick(meeting)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Calendar</h1>
          <p className="text-muted-foreground">Manage your meetings and schedule</p>
        </div>
        <Dialog open={isScheduleModalOpen} onOpenChange={setIsScheduleModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="w-4 h-4 mr-2" />
              Schedule Meeting
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Schedule New Meeting</DialogTitle>
              <DialogDescription>
                Create a new meeting and invite participants.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">Title</Label>
                <Input 
                  placeholder="Meeting title" 
                  className="col-span-3" 
                  value={scheduleForm.title}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">Description</Label>
                <Textarea 
                  placeholder="Meeting description..." 
                  className="col-span-3" 
                  value={scheduleForm.description}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right">Date</Label>
                <Input 
                  type="date" 
                  className="col-span-3" 
                  value={scheduleForm.date}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, date: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="startTime" className="text-right">Start</Label>
                  <Input 
                    type="time" 
                    className="col-span-3" 
                    value={scheduleForm.startTime}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, startTime: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="endTime" className="text-right">End</Label>
                  <Input 
                    type="time" 
                    className="col-span-3" 
                    value={scheduleForm.endTime}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, endTime: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="priority" className="text-right">Priority</Label>
                <Select 
                  value={scheduleForm.priority} 
                  onValueChange={(value) => setScheduleForm({ ...scheduleForm, priority: value })}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="participants" className="text-right">Participants</Label>
                <Select 
                  value={scheduleForm.participants} 
                  onValueChange={(value) => setScheduleForm({ ...scheduleForm, participants: value })}
                  multiple
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select participants" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="John Doe">John Doe</SelectItem>
                    <SelectItem value="Sarah Smith">Sarah Smith</SelectItem>
                    <SelectItem value="Mike Johnson">Mike Johnson</SelectItem>
                    <SelectItem value="Emma Davis">Emma Davis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsScheduleModalOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-gradient-primary" onClick={handleScheduleSubmit}>
                Schedule Meeting
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* View Controls */}
      <Card className="shadow-soft">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={handlePrev}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <h2 className="text-lg font-semibold">
                  {viewMode === 'month' ? formatDate(currentDate) : 
                   viewMode === 'week' ? formatWeekRange(getWeekRange(currentDate).start, getWeekRange(currentDate).end) : 
                   currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </h2>
                <Button variant="ghost" size="sm" onClick={handleNext}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button 
                variant={viewMode === 'month' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('month')}
              >
                Month
              </Button>
              <Button 
                variant={viewMode === 'week' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('week')}
              >
                Week
              </Button>
              <Button 
                variant={viewMode === 'day' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('day')}
              >
                Day
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Summary */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <div className="text-2xl font-bold text-foreground">{stats.totalMeetings}</div>
              <div className="text-sm text-muted-foreground">Total Meetings</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-red-500/10">
              <div className="text-2xl font-bold text-red-500">{stats.highPriority}</div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-yellow-500/10">
              <div className="text-2xl font-bold text-yellow-500">{stats.mediumPriority}</div>
              <div className="text-sm text-muted-foreground">Medium Priority</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-green-500/10">
              <div className="text-2xl font-bold text-green-500">{stats.lowPriority}</div>
              <div className="text-sm text-muted-foreground">Low Priority</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calendar View */}
      <div>
        {viewMode === 'month' && renderMonthView()}
        {viewMode === 'week' && renderWeekView()}
        {viewMode === 'day' && renderDayView()}
      </div>

      {/* Edit Meeting Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Meeting</DialogTitle>
            <DialogDescription>
              Update the details of the selected meeting.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">Title</Label>
              <Input 
                placeholder="Meeting title" 
                className="col-span-3" 
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Textarea 
                placeholder="Meeting description..." 
                className="col-span-3" 
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">Date</Label>
              <Input 
                type="date" 
                className="col-span-3" 
                value={editForm.date}
                onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="startTime" className="text-right">Start</Label>
                <Input 
                  type="time" 
                  className="col-span-3" 
                  value={editForm.startTime}
                  onChange={(e) => setEditForm({ ...editForm, startTime: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="endTime" className="text-right">End</Label>
                <Input 
                  type="time" 
                  className="col-span-3" 
                  value={editForm.endTime}
                  onChange={(e) => setEditForm({ ...editForm, endTime: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="priority" className="text-right">Priority</Label>
              <Select 
                value={editForm.priority} 
                onValueChange={(value) => setEditForm({ ...editForm, priority: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="participants" className="text-right">Participants</Label>
              <Select 
                value={editForm.participants} 
                onValueChange={(value) => setEditForm({ ...editForm, participants: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select participants" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="John Doe">John Doe</SelectItem>
                  <SelectItem value="Sarah Smith">Sarah Smith</SelectItem>
                  <SelectItem value="Mike Johnson">Mike Johnson</SelectItem>
                  <SelectItem value="Emma Davis">Emma Davis</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-gradient-primary" onClick={handleEditSubmit}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Meeting Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Meeting</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the meeting "{selectedMeeting?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-destructive text-destructive-foreground" 
              onClick={handleDeleteConfirm}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}