import { Project } from "@/types/project";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import StatusBadge from "./StatusBadge";

type Props = {
    project: Project;
    onPress: () => void;
};

export default function ProjectItem({ project, onPress }: Props) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={{ padding: 12 }}>
                <Text numberOfLines={1}>{project.name}</Text>
                <Text numberOfLines={1}>{project.clientName}</Text>
                <StatusBadge status={project.status} />
            </View>
        </TouchableOpacity>
    );
}
