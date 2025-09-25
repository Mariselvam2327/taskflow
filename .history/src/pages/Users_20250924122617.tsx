// import { useState } from "react";
// import { Plus, Edit, Trash2, Search, Shield, User, Crown } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
// import { 
//   Select, 
//   SelectContent, 
//   SelectItem, 
//   SelectTrigger, 
//   SelectValue 
// } from "@/components/ui/select";

// // Mock data
// const mockUsers = [
//   {
//     id: 1,
//     name: "John Doe",
//     email: "john.doe@taskflow.com",
//     role: "superadmin",
//     status: "active",
//     avatar: undefined,
//     joinedDate: "2023-01-15",
//     lastLogin: "2024-01-15"
//   },
//   {
//     id: 2,
//     name: "Sarah Smith",
//     email: "sarah.smith@taskflow.com",
//     role: "admin",
//     status: "active",
//     avatar: undefined,
//     joinedDate: "2023-03-22",
//     lastLogin: "2024-01-14"
//   },
//   {
//     id: 3,
//     name: "Mike Johnson",
//     email: "mike.johnson@taskflow.com",
//     role: "user",
//     status: "active",
//     avatar: undefined,
//     joinedDate: "2023-06-10",
//     lastLogin: "2024-01-15"
//   },
//   {
//     id: 4,
//     name: "Emma Davis",
//     email: "emma.davis@taskflow.com",
//     role: "user",
//     status: "inactive",
//     avatar: undefined,
//     joinedDate: "2023-08-05",
//     lastLogin: "2024-01-10"
//   },
//   {
//     id: 5,
//     name: "Alex Thompson",
//     email: "alex.thompson@taskflow.com",
//     role: "admin",
//     status: "active",
//     avatar: undefined,
//     joinedDate: "2023-09-18",
//     lastLogin: "2024-01-15"
//   },
// ];

// const getRoleColor = (role: string) => {
//   switch (role) {
//     case 'superadmin': return 'bg-gradient-primary text-white';
//     case 'admin': return 'bg-status-progress text-white';
//     case 'user': return 'bg-muted text-muted-foreground';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// const getRoleIcon = (role: string) => {
//   switch (role) {
//     case 'superadmin': return <Crown className="w-3 h-3" />;
//     case 'admin': return <Shield className="w-3 h-3" />;
//     case 'user': return <User className="w-3 h-3" />;
//     default: return <User className="w-3 h-3" />;
//   }
// };

// const getStatusColor = (status: string) => {
//   switch (status) {
//     case 'active': return 'bg-status-completed text-white';
//     case 'inactive': return 'bg-muted text-muted-foreground';
//     default: return 'bg-muted text-muted-foreground';
//   }
// };

// export default function Users() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [currentUser] = useState({ role: 'admin' }); // Mock current user

//   const filteredUsers = mockUsers.filter(user => 
//     user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.role.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const userStats = {
//     total: mockUsers.length,
//     superadmins: mockUsers.filter(u => u.role === 'superadmin').length,
//     admins: mockUsers.filter(u => u.role === 'admin').length,
//     users: mockUsers.filter(u => u.role === 'user').length,
//   };

//   const canManageUsers = currentUser.role === 'superadmin';

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">Users</h1>
//           <p className="text-muted-foreground">
//             {canManageUsers ? "Manage team members and their roles" : "View team members"}
//           </p>
//         </div>
//         {canManageUsers && (
//           <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
//             <DialogTrigger asChild>
//               <Button className="bg-gradient-primary">
//                 <Plus className="w-4 h-4 mr-2" />
//                 Add User
//               </Button>
//             </DialogTrigger>
//             <DialogContent className="sm:max-w-[400px]">
//               <DialogHeader>
//                 <DialogTitle>Add New User</DialogTitle>
//                 <DialogDescription>
//                   Create a new user account and assign a role.
//                 </DialogDescription>
//               </DialogHeader>
//               <div className="grid gap-4 py-4">
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="name" className="text-right">Name</Label>
//                   <Input placeholder="Full name" className="col-span-3" />
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="email" className="text-right">Email</Label>
//                   <Input type="email" placeholder="user@example.com" className="col-span-3" />
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="role" className="text-right">Role</Label>
//                   <Select>
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select role" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="superadmin">Superadmin</SelectItem>
//                       <SelectItem value="admin">Admin</SelectItem>
//                       <SelectItem value="user">User</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>
//               <DialogFooter>
//                 <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
//                   Cancel
//                 </Button>
//                 <Button className="bg-gradient-primary">Create User</Button>
//               </DialogFooter>
//             </DialogContent>
//           </Dialog>
//         )}
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Total Users</p>
//                 <p className="text-2xl font-bold">{userStats.total}</p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                 <User className="w-4 h-4 text-primary" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Superadmins</p>
//                 <p className="text-2xl font-bold text-primary">{userStats.superadmins}</p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                 <Crown className="w-4 h-4 text-primary" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Admins</p>
//                 <p className="text-2xl font-bold text-status-progress">{userStats.admins}</p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-status-progress/10 flex items-center justify-center">
//                 <Shield className="w-4 h-4 text-status-progress" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="shadow-soft">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-muted-foreground">Users</p>
//                 <p className="text-2xl font-bold">{userStats.users}</p>
//               </div>
//               <div className="w-8 h-8 rounded-full bg-muted/10 flex items-center justify-center">
//                 <User className="w-4 h-4 text-muted-foreground" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Search */}
//       <Card className="shadow-soft">
//         <CardContent className="p-4">
//           <div className="relative max-w-md">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//             <Input
//               placeholder="Search users by name, email, or role..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="pl-10"
//             />
//           </div>
//         </CardContent>
//       </Card>

//       {/* Users Table */}
//       <Card className="shadow-soft">
//         <CardHeader>
//           <CardTitle>Team Members ({filteredUsers.length})</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>User</TableHead>
//                 <TableHead>Role</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Last Login</TableHead>
//                 {canManageUsers && <TableHead>Actions</TableHead>}
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredUsers.map((user) => (
//                 <TableRow key={user.id}>
//                   <TableCell>
//                     <div className="flex items-center space-x-3">
//                       <Avatar className="h-10 w-10">
//                         <AvatarImage src={user.avatar} alt={user.name} />
//                         <AvatarFallback className="bg-gradient-primary text-white">
//                           {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div>
//                         <div className="font-medium">{user.name}</div>
//                         <div className="text-sm text-muted-foreground">{user.email}</div>
//                       </div>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <Badge className={getRoleColor(user.role)} variant="secondary">
//                       <div className="flex items-center space-x-1">
//                         {getRoleIcon(user.role)}
//                         <span className="capitalize">{user.role}</span>
//                       </div>
//                     </Badge>
//                   </TableCell>
//                   <TableCell>
//                     <Badge className={getStatusColor(user.status)} variant="secondary">
//                       {user.status}
//                     </Badge>
//                   </TableCell>
//                   <TableCell className="text-muted-foreground">
//                     {user.lastLogin}
//                   </TableCell>
//                   {canManageUsers && (
//                     <TableCell>
//                       <div className="flex space-x-2">
//                         <Button variant="ghost" size="sm">
//                           <Edit className="w-4 h-4" />
//                         </Button>
//                         <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
//                           <Trash2 className="w-4 h-4" />
//                         </Button>
//                       </div>
//                     </TableCell>
//                   )}
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }





import { useState } from "react";
import { Plus, Edit, Trash2, Search, Shield, User, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

// Initial mock data
const initialUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@taskflow.com",
    role: "superadmin",
    status: "active",
    avatar: undefined,
    joinedDate: "2023-01-15",
    lastLogin: "2024-01-15"
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah.smith@taskflow.com",
    role: "admin",
    status: "active",
    avatar: undefined,
    joinedDate: "2023-03-22",
    lastLogin: "2024-01-14"
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@taskflow.com",
    role: "user",
    status: "active",
    avatar: undefined,
    joinedDate: "2023-06-10",
    lastLogin: "2024-01-15"
  },
  {
    id: 4,
    name: "Emma Davis",
    email: "emma.davis@taskflow.com",
    role: "user",
    status: "inactive",
    avatar: undefined,
    joinedDate: "2023-08-05",
    lastLogin: "2024-01-10"
  },
  {
    id: 5,
    name: "Alex Thompson",
    email: "alex.thompson@taskflow.com",
    role: "admin",
    status: "active",
    avatar: undefined,
    joinedDate: "2023-09-18",
    lastLogin: "2024-01-15"
  },
];

const getRoleColor = (role) => {
  switch (role) {
    case 'superadmin': return 'bg-gradient-primary text-white';
    case 'admin': return 'bg-status-progress text-white';
    case 'user': return 'bg-muted text-muted-foreground';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getRoleIcon = (role) => {
  switch (role) {
    case 'superadmin': return <Crown className="w-3 h-3" />;
    case 'admin': return <Shield className="w-3 h-3" />;
    case 'user': return <User className="w-3 h-3" />;
    default: return <User className="w-3 h-3" />;
  }
};

const getStatusColor = (status) => {
  switch (status) {
    case 'active': return 'bg-status-completed text-white';
    case 'inactive': return 'bg-muted text-muted-foreground';
    default: return 'bg-muted text-muted-foreground';
  }
};

export default function Users() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState(initialUsers);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentUser] = useState({ role: 'superadmin' }); // Mock current user
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: ""
  });

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const userStats = {
    total: users.length,
    superadmins: users.filter(u => u.role === 'superadmin').length,
    admins: users.filter(u => u.role === 'admin').length,
    users: users.filter(u => u.role === 'user').length,
  };

  const canManageUsers = currentUser.role === 'superadmin';

  // Handle form submission to add a new user
  const handleAddUser = () => {
    const newUser = {
      id: users.length + 1,
      name: form.name,
      email: form.email,
      role: form.role,
      status: "active",
      avatar: undefined,
      joinedDate: "2025-09-24", // Current date
      lastLogin: "2025-09-24"  // Current date
    };
    setUsers([...users, newUser]);
    setForm({ name: "", email: "", role: "" });
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Users</h1>
          <p className="text-muted-foreground">
            {canManageUsers ? "Manage team members and their roles" : "View team members"}
          </p>
        </div>
        {canManageUsers && (
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary">
                <Plus className="w-4 h-4 mr-2" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[400px]">
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>
                  Create a new user account and assign a role.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Name</Label>
                  <Input 
                    id="name"
                    placeholder="Full name" 
                    className="col-span-3" 
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">Email</Label>
                  <Input 
                    id="email"
                    type="email" 
                    placeholder="user@example.com" 
                    className="col-span-3" 
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right">Role</Label>
                  <Select 
                    value={form.role} 
                    onValueChange={(value) => setForm({ ...form, role: value })}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="superadmin">Superadmin</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="user">User</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-gradient-primary" onClick={handleAddUser}>
                  Create User
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{userStats.total}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Superadmins</p>
                <p className="text-2xl font-bold text-primary">{userStats.superadmins}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Crown className="w-4 h-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Admins</p>
                <p className="text-2xl font-bold text-status-progress">{userStats.admins}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-status-progress/10 flex items-center justify-center">
                <Shield className="w-4 h-4 text-status-progress" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Users</p>
                <p className="text-2xl font-bold">{userStats.users}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-muted/10 flex items-center justify-center">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="shadow-soft">
        <CardContent className="p-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search users by name, email, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Team Members ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                {canManageUsers && <TableHead>Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="bg-gradient-primary text-white">
                          {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRoleColor(user.role)} variant="secondary">
                      <div className="flex items-center space-x-1">
                        {getRoleIcon(user.role)}
                        <span className="capitalize">{user.role}</span>
                      </div>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(user.status)} variant="secondary">
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {user.lastLogin}
                  </TableCell>
                  {canManageUsers && (
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}