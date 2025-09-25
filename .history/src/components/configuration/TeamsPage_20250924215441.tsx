import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Edit, Trash2 } from "lucide-react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const TeamsPage = () => {
  const [teams, setTeams] = useState([
    { id: 1, name: "Design Team", lead: "Sarah Johnson" },
    { id: 2, name: "Marketing Team", lead: "Mike Davis" },
    { id: 3, name: "Customer Success", lead: "Emma Wilson" },
    { id: 4, name: "IT Security", lead: "Alex Thompson" },
  ]);
  const [persons] = useState([
    { id: 1, name: "Sarah Johnson", role: "Designer" },
    { id: 2, name: "Mike Davis", role: "Marketing Lead" },
    { id: 3, name: "Emma Wilson", role: "Customer Success" },
    { id: 4, name: "Alex Thompson", role: "Security Analyst" },
  ]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [formData, setFormData] = useState({ name: "", lead: "" });

  const handleAddSubmit = () => {
    const newTeam = { id: teams.length + 1, ...formData };
    setTeams([...teams, newTeam]);
    setFormData({ name: "", lead: "" });
    setIsAddModalOpen(false);
  };

  const handleEditClick = (team) => {
    setSelectedTeam(team);
    setFormData({ name: team.name, lead: team.lead });
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = () => {
    setTeams(teams.map(t => 
      t.id === selectedTeam.id ? { ...t, ...formData } : t
    ));
    setIsEditModalOpen(false);
    setSelectedTeam(null);
  };

  const handleDeleteClick = (team) => {
    setTeams(teams.filter(t => t.id !== team.id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Teams</h1>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="w-4 h-4 mr-2" /> Add Team
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Team</DialogTitle>
              <DialogDescription>Create a new team.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="lead" className="text-right">Lead</Label>
                <Select
                  value={formData.lead}
                  onValueChange={(value) => setFormData({ ...formData, lead: value })}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select lead" />
                  </SelectTrigger>
                  <SelectContent>
                    {persons.map(person => (
                      <SelectItem key={person.id} value={person.name}>{person.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
              <Button className="bg-gradient-primary" onClick={handleAddSubmit}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4">
        {teams.map((team) => (
          <Card key={team.id} className="shadow-soft">
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">{team.name}</h3>
                <p className="text-muted-foreground">Lead: {team.lead}</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" onClick={() => handleEditClick(team)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDeleteClick(team)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Team</DialogTitle>
            <DialogDescription>Update team details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lead" className="text-right">Lead</Label>
              <Select
                value={formData.lead}
                onValueChange={(value) => setFormData({ ...formData, lead: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select lead" />
                </SelectTrigger>
                <SelectContent>
                  {persons.map(person => (
                    <SelectItem key={person.id} value={person.name}>{person.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button className="bg-gradient-primary" onClick={handleEditSubmit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TeamsPage;