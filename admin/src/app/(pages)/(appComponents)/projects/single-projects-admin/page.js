import ProjectList from '@/app/components/ProjectList';
import { CommonLayout, images } from '@in-detail/shared';

export default function SingleProjectsAdmin() {
  return (
    <ProjectList
      title="Single Projects"
      projectType="single"
      addProjectRoute="/projects/add-projects"
      LayoutComponent={CommonLayout}
      images={images}
    />
  );
}
