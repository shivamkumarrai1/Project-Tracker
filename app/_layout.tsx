import { ProjectProvider } from "@/context/ProjectContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ProjectProvider>
      <Stack />
    </ProjectProvider>
  );
}
