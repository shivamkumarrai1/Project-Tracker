import { Project } from "@/types/project";

export const MOCK_PROJECTS: Project[] = [
    {
        id: 1,
        name: "Payment Gateway Integration",
        clientName: "Acme Corp",
        status: "active",
        startDate: "2024-01-10",
    },
    {
        id: 2,
        name: "Mobile App Redesign With Very Very Long Name",
        clientName: "Globex",
        status: "completed",
        startDate: "2024-02-01",
    },
    {
        id: 3,
        name: "Internal Admin Portal",
        clientName: "Umbrella",
        status: "completed",
        startDate: "2023-10-05",
        endDate: "2024-01-05",
    },
];
