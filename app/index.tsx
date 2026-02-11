import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

import ProjectItem from "@/components/ProjectItem";
import SearchBar from "@/components/SearchBar";
import { useProjects } from "@/context/ProjectContext";

export default function ProjectListScreen() {
    const router = useRouter();

    const { projects, loading, error, refresh } = useProjects();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<string | null>(null);

    const filtered = useMemo(() => {
        return projects.filter((p) => {
            const matchSearch =
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.clientName.toLowerCase().includes(search.toLowerCase());

            const matchStatus = statusFilter ? p.status === statusFilter : true;

            return matchSearch && matchStatus;
        });
    }, [projects, search, statusFilter]);

    // loading
    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center" }}>
                <ActivityIndicator />
            </View>
        );
    }

    // api error
    if (error) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text>Something went wrong.</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <SearchBar
                value={search}
                onChange={setSearch}
                status={statusFilter}
                onStatusChange={setStatusFilter}
            />

            {/* empty original list */}
            {projects.length === 0 ? (
                <View style={{ alignItems: "center", marginTop: 40 }}>
                    <Text>No projects available.</Text>
                </View>
            ) : (
                <FlatList
                    data={filtered}
                    keyExtractor={(item) => item.id.toString()}
                    onRefresh={refresh}
                    refreshing={loading}
                    renderItem={({ item }) => (
                        <ProjectItem
                            project={item}
                            onPress={() => router.push({
                                pathname: "/projects/[id]",
                                params: { id: item.id },
                            })}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={{ alignItems: "center", marginTop: 40 }}>
                            <Text>No results found.</Text>
                        </View>
                    }
                />
            )}
        </View>
    );
}
