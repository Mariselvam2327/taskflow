import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus } from "lucide-react";
import { getOptions, subscribe, optionsActions } from "@/lib/optionsStore";

type ListKey = "projects" | "teams" | "people";

function ListEditor({ title, listKey, placeholder }: { title: string; listKey: ListKey; placeholder: string }) {
  const [items, setItems] = useState<string[]>(getOptions()[listKey]);
  const [value, setValue] = useState("");

  useEffect(() => {
    const unsub = subscribe(() => {
      setItems(getOptions()[listKey]);
    });
    return unsub;
  }, [listKey]);

  const add = () => {
    if (!value.trim()) return;
    if (listKey === "projects") optionsActions.addProject(value);
    if (listKey === "teams") optionsActions.addTeam(value);
    if (listKey === "people") optionsActions.addPerson(value);
    setValue("");
  };

  const remove = (name: string) => {
    if (listKey === "projects") optionsActions.removeProject(name);
    if (listKey === "teams") optionsActions.removeTeam(name);
    if (listKey === "people") optionsActions.removePerson(name);
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input placeholder={placeholder} value={value} onChange={(e) => setValue(e.target.value)} />
          <Button className="bg-gradient-primary" onClick={add}>
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((name) => (
            <div key={name} className="flex items-center gap-1 rounded-md border px-2 py-1">
              <Badge variant="secondary">{name}</Badge>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => remove(name)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {items.length === 0 && <p className="text-sm text-muted-foreground">No items yet.</p>}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Config() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Configuration</h1>
        <p className="text-muted-foreground">Manage selectable options used across the app.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ListEditor title="Projects" listKey="projects" placeholder="Add project name" />
        <ListEditor title="Teams" listKey="teams" placeholder="Add team name" />
        <ListEditor title="People" listKey="people" placeholder="Add person name" />
      </div>
    </div>
  );
}


