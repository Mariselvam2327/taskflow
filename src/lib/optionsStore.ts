import { useEffect, useState } from "react";
import { people as defaultPeople, projects as defaultProjects, teams as defaultTeams, priorities as defaultPriorities, taskTypes as defaultTaskTypes, taskStatuses as defaultTaskStatuses, followUpStatuses as defaultFollowUpStatuses } from "@/config/options";

type OptionState = {
  projects: string[];
  teams: string[];
  people: string[];
  priorities: string[];
  taskTypes: string[];
  taskStatuses: string[];
  followUpStatuses: string[];
};

const STORAGE_KEY = "app.options";

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function readFromStorage(): OptionState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed) return null;
    return parsed as OptionState;
  } catch {
    return null;
  }
}

function writeToStorage(state: OptionState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
}

function getDefaultState(): OptionState {
  return {
    projects: uniqueSorted(defaultProjects),
    teams: uniqueSorted(defaultTeams),
    people: uniqueSorted(defaultPeople),
    priorities: uniqueSorted(defaultPriorities),
    taskTypes: uniqueSorted(defaultTaskTypes),
    taskStatuses: uniqueSorted(defaultTaskStatuses),
    followUpStatuses: uniqueSorted(defaultFollowUpStatuses),
  };
}

let state: OptionState = (() => {
  const fromStorage = readFromStorage();
  if (!fromStorage) return getDefaultState();
  // Merge storage with defaults (include newly added defaults automatically)
  return {
    projects: uniqueSorted([...(fromStorage.projects || []), ...defaultProjects]),
    teams: uniqueSorted([...(fromStorage.teams || []), ...defaultTeams]),
    people: uniqueSorted([...(fromStorage.people || []), ...defaultPeople]),
    priorities: uniqueSorted([...(fromStorage.priorities || []), ...defaultPriorities]),
    taskTypes: uniqueSorted([...(fromStorage.taskTypes || []), ...defaultTaskTypes]),
    taskStatuses: uniqueSorted([...(fromStorage.taskStatuses || []), ...defaultTaskStatuses]),
    followUpStatuses: uniqueSorted([...(fromStorage.followUpStatuses || []), ...defaultFollowUpStatuses]),
  };
})();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Reflect external changes (other tabs)
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      const next = readFromStorage();
      if (next) {
        state = next;
        notify();
      }
    }
  });
}

export function getOptions(): OptionState {
  return state;
}

function update(mutator: (s: OptionState) => OptionState) {
  state = mutator(state);
  writeToStorage(state);
  notify();
}

function addTo(listName: keyof OptionState, value: string) {
  const trimmed = (value || "").trim();
  if (!trimmed) return;
  update((s) => ({ ...s, [listName]: uniqueSorted([...(s[listName] as string[]), trimmed]) } as OptionState));
}

function removeFrom(listName: keyof OptionState, value: string) {
  update((s) => ({ ...s, [listName]: (s[listName] as string[]).filter((v) => v !== value) } as OptionState));
}

export const optionsActions = {
  addProject: (name: string) => addTo("projects", name),
  removeProject: (name: string) => removeFrom("projects", name),
  addTeam: (name: string) => addTo("teams", name),
  removeTeam: (name: string) => removeFrom("teams", name),
  addPerson: (name: string) => addTo("people", name),
  removePerson: (name: string) => removeFrom("people", name),
};

// React hook to consume dynamic options with live updates
export function useOptions(): OptionState {
  const [opts, setOpts] = useState<OptionState>(getOptions());
  useEffect(() => {
    const unsub = subscribe(() => setOpts(getOptions()));
    return unsub;
  }, []);
  return opts;
}


