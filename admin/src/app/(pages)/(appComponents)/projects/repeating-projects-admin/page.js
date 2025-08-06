import ProjectList from "@/app/components/ProjectList";
import { CommonLayout, images } from "@in-detail/shared";

export default function RepeatingProjectsAdmin() {
  return (
    <ProjectList
      title="Repeating Projects"
      projectType="repeating"
      addProjectRoute="/projects/add-projects"
      LayoutComponent={CommonLayout}
      images={images}
    />
  );
} 