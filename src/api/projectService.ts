import { MOCK_PROJECTS } from "@/mock/projects";
import { Project, ProjectStatus } from "@/types/project";

export const fetchProjects = async (): Promise<Project[]> => {
    await new Promise((r) => setTimeout(r, 500)); // fake delay
    return MOCK_PROJECTS;
};

export const updateProjectStatus = async (
    id: number,
    status: ProjectStatus
): Promise<Project> => {
    await new Promise((r) => setTimeout(r, 300));

    const project = MOCK_PROJECTS.find((p) => p.id === id);
    if (!project) throw new Error("Not found");

    project.status = status;
    return project;
};
