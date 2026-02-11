import { ProjectStatus } from "@/types/project";
import React from "react";
import { Text, View } from "react-native";

type Props = {
    status: ProjectStatus;
};

export default function StatusBadge({ status }: Props) {
    const getLabel = () => {
        switch (status) {
            case "active":
                return "Active";
            case "on_hold":
                return "On Hold";
            case "completed":
                return "Completed";
            default:
                return status;
        }
    };

    return (
        <View
            style={{
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 4,
                backgroundColor: "#ddd",
                alignSelf: "flex-start",
            }}
        >
            <Text>{getLabel()}</Text>
        </View>
    );
}
