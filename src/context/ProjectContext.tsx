import { MOCK_PROJECTS } from "@/mock/projects";
import { Project } from "@/types/project";
import React, { createContext, useContext, useEffect, useState } from "react";

type ContextType = {
    projects: Project[];
    loading: boolean;
    error: string | null;
    refresh: () => Promise<void>;
    updateStatus: (id: number, status: Project["status"]) => void;
};

const ProjectContext = createContext<ContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = async () => {
        try {
            setLoading(true);
            // simulate api
            await new Promise((r) => setTimeout(r, 500));
            setProjects(MOCK_PROJECTS);
        } catch (e) {
            setError("Failed to load");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const refresh = async () => {
        await load();
    };

    const updateStatus = (id: number, status: Project["status"]) => {
        setProjects((prev) =>
            prev.map((p) => (p.id === id ? { ...p, status } : p))
        );
    };

    return (
        <ProjectContext.Provider
            value={{ projects, loading, error, refresh, updateStatus }}
        >
            {children}
        </ProjectContext.Provider>
    );
}

export function useProjects() {
    const ctx = useContext(ProjectContext);
    if (!ctx) throw new Error("useProjects must be inside ProjectProvider");
    return ctx;
}
