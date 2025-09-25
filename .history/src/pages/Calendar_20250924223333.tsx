import { useState } from "react";
import { Plus, Calendar as CalendarIcon, Clock, Users, ChevronLeft, ChevronRight, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

// Initial mock data (updated to use duration instead of endTime)
const initialMeetings = [
  {
    id: 1,
    title: "Weekly Team Standup",
    description: "Regular team sync and progress updates",
    startTime: "09:00",
    duration: 0.5, // in hours
    participants: ["John Doe", "Sarah Smith", "Mike Johnson"],
    date: "2024-01-15"
  },
  {
    id: 2,
    title: "Client Presentation",
    description: "Present Q4 results to key stakeholders",
    startTime: "14:00",
    duration: 1.5, // in hours
    participants: ["Emma Davis", "Alex Thompson"],
    date: "2024-01-15"
  },
  {
    id: 3,
    title: "Project Review Meeting",
    description: "Review current project status and next steps",
    startTime: "16:00",
    duration: 1, // in hours
    participants: ["Team Lead", "QA Team"],
    date: "2024-01-16"
  },
  {
    id: 4,
    title: "Budget Planning Session",
    description: "Plan budget allocation for Q1 2024",
    startTime: "10:00",
    duration: 1.5, // in hours
    participants: ["Finance Team", "Department Heads"],
    date: "2024-01-17"
  },
];

// Utility function to calculate endTime from startTime and duration
const calculateEndTime = (startTime, duration) => {
  const [hours, minutes] = startTime.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes + duration * 60;
  const endHours = Math.floor(totalMinutes / 60) % 24;
  const endMinutes = totalMinutes % 60;
  return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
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
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [scheduleForm, setScheduleForm] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    duration: "", // in hours
    participants: ""
  });
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    duration: "", // in hours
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
      duration: parseFloat(scheduleForm.duration), // Ensure duration is a number
      participants: [scheduleForm.participants] // Store as array for consistency
    };
    setMeetings([...meetings, newMeeting]);
    setScheduleForm({
      title: "",
      description: "",
      date: "",
      startTime: "",
      duration: "",
      participants: ""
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
      duration: meeting.duration.toString(), // Convert to string for input
      participants: meeting.participants[0] || ""
    });
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = () => {
    setMeetings(meetings.map(m => 
      m.id === selectedMeeting.id ? { ...m, ...editForm, duration: parseFloat(editForm.duration), participants: [editForm.participants] } : m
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
      <Card className="shadow-soft">
        <CardHeader className="pb-2">
          <div className="grid grid-cols-7">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="px-2 py-1 text-center text-xs font-medium text-muted-foreground">
                {day}
              </div>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              const isToday = day && day.toDateString() === new Date().toDateString();
              const meetingsForDay = day ? getMeetingsForDate(day) : [];
              return (
                <div
                  key={index}
                  className={`min-h-[120px] rounded-lg border bg-background p-2 transition hover:shadow-sm ${
                    day ? '' : 'bg-muted/40'
                  } ${isToday ? 'ring-2 ring-primary/60' : 'border-border'}`}
                >
                  {day && (
                    <>
                      <div className="flex items-center justify-between">
                        <div className={`text-sm font-semibold ${isToday ? 'text-primary' : ''}`}>{day.getDate()}</div>
                        {meetingsForDay.length > 0 && (
                          <span className="text-[10px] rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
                            {meetingsForDay.length} event{meetingsForDay.length > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 space-y-1.5">
                        {meetingsForDay.map(meeting => (
                          <div
                            key={meeting.id}
                            className="group cursor-pointer rounded-md border border-transparent bg-primary/5 px-2 py-1 text-xs transition hover:border-primary/30 hover:bg-primary/10"
                            onClick={() => handleEditClick(meeting)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="font-medium">
                                {meeting.startTime} · {meeting.title}
                              </div>
                              <div className="opacity-0 transition group-hover:opacity-100">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => { e.stopPropagation(); handleEditClick(meeting); }}
                                >
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-destructive hover:text-destructive"
                                  onClick={(e) => { e.stopPropagation(); handleDeleteClick(meeting); }}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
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
          <Card key={day.toISOString()} className="shadow-soft">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                {day.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {getMeetingsForDate(day).length > 0 ? (
                  getMeetingsForDate(day).map(meeting => (
                    <div key={meeting.id} className="flex items-start justify-between rounded-md border bg-background p-3">
                      <div>
                        <div className="font-medium">{meeting.title}</div>
                        <p className="text-sm text-muted-foreground">{meeting.description}</p>
                        <div className="mt-1 flex items-center text-sm text-muted-foreground">
                          <Clock className="mr-1 h-4 w-4" />
                          {meeting.startTime} - {calculateEndTime(meeting.startTime, meeting.duration)}
                        </div>
                        <div className="mt-1 flex items-center text-sm text-muted-foreground">
                          <Users className="mr-1 h-4 w-4" />
                          {meeting.participants.join(', ')}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditClick(meeting)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDeleteClick(meeting)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No meetings scheduled</p>
                )}
              </div>
            </CardContent>
          </Card>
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
        <Card className="shadow-soft">
          <CardContent className="relative h-[600px] p-4">
            {Array.from({ length: 24 }).map((_, hour) => (
              <div
                key={hour}
                className="absolute w-full border-t border-border text-[10px] text-muted-foreground"
                style={{ top: `${(hour / 24) * 100}%`, height: `${100 / 24}%` }}
              >
                {hour}:00
              </div>
            ))}
            {meetingsToday.map(meeting => {
              const startHour = parseInt(meeting.startTime.split(':')[0]);
              const startMinute = parseInt(meeting.startTime.split(':')[1]);
              const startPercent = ((startHour * 60 + startMinute) / (24 * 60)) * 100;
              const durationPercent = (meeting.duration * 60 / (24 * 60)) * 100;
              return (
                <div
                  key={meeting.id}
                  className="absolute left-12 right-4 cursor-pointer rounded-md border border-primary/30 bg-primary/10 p-2 backdrop-blur-[1px] transition hover:bg-primary/15"
                  style={{ top: `${startPercent}%`, height: `${durationPercent}%` }}
                >
                  <div className="font-medium">{meeting.title}</div>
                  <p className="text-xs text-muted-foreground">{meeting.description}</p>
                  <div className="mt-1 flex items-center text-xs text-muted-foreground">
                    <Users className="mr-1 h-3 w-3" />
                    {meeting.participants.join(', ')}
                  </div>
                  <div className="mt-1 flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditClick(meeting)}
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDeleteClick(meeting)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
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
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="startTime" className="text-right">Start Time</Label>
                <Input 
                  type="time" 
                  className="col-span-3" 
                  value={scheduleForm.startTime}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, startTime: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="duration" className="text-right">Duration (hours)</Label>
                <Input 
                  type="number" 
                  step="0.5" 
                  min="0.5" 
                  placeholder="e.g., 1.5" 
                  className="col-span-3" 
                  value={scheduleForm.duration}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, duration: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="participants" className="text-right">Participants</Label>
                <Select 
                  value={scheduleForm.participants} 
                  onValueChange={(value) => setScheduleForm({ ...scheduleForm, participants: value })}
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
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={handlePrev}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="rounded-md bg-gradient-primary/10 px-3 py-1 text-lg font-semibold text-foreground">
                {viewMode === 'month' ? formatDate(currentDate) : 
                 viewMode === 'week' ? formatWeekRange(getWeekRange(currentDate).start, getWeekRange(currentDate).end) : 
                 currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </h2>
              <Button variant="ghost" size="sm" onClick={handleNext}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-2">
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
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="startTime" className="text-right">Start Time</Label>
              <Input 
                type="time" 
                className="col-span-3" 
                value={editForm.startTime}
                onChange={(e) => setEditForm({ ...editForm, startTime: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="duration" className="text-right">Duration (hours)</Label>
              <Input 
                type="number" 
                step="0.5" 
                min="0.5" 
                placeholder="e.g., 1.5" 
                className="col-span-3" 
                value={editForm.duration}
                onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
              />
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