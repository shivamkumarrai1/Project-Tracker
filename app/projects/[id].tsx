import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

import { useProjects } from "@/context/ProjectContext";

export default function ProjectDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();

    const { projects, updateStatus } = useProjects();

    const project = projects.find((p) => p.id.toString() === id);

    if (!project) {
        return (
            <View style={{ padding: 20 }}>
                <Text>Project not found.</Text>
            </View>
        );
    }

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>{project.name}</Text>
            <Text>Client: {project.clientName}</Text>
            <Text>Status: {project.status}</Text>
            <Text>Start: {project.startDate}</Text>
            <Text>End: {project.endDate || "N/A"}</Text>

            <View style={{ height: 20 }} />

            <Button
                title="Mark Active"
                onPress={() => updateStatus(project.id, "active")}
            />
            <Button
                title="Mark On Hold"
                onPress={() => updateStatus(project.id, "on_hold")}
            />
            <Button
                title="Mark Completed"
                onPress={() => updateStatus(project.id, "completed")}
            />

            <View style={{ height: 20 }} />

            <Button title="Back" onPress={() => router.back()} />
        </View>
    );
}
