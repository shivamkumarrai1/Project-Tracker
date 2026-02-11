export type ProjectStatus = "active" | "on_hold" | "completed";

export type Project = {
    id: number;
    name: string;
    clientName: string;
    status: ProjectStatus;
    startDate: string;
    endDate?: string;
};
