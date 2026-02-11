import { fetchProjects } from "@/api/projectService";
import { Project } from "@/types/project";
import { useEffect, useState } from "react";

export default function useProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const load = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchProjects();
            setProjects(data);
        } catch (e) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };
    const updateStatus = (id: number, status: Project["status"]) => {
        setProjects((prev) =>
            prev.map((p) => (p.id === id ? { ...p, status } : p))
        );
    };


    useEffect(() => {
        load();
    }, []);

    return { projects, loading, error, refresh: load, updateStatus };
}
