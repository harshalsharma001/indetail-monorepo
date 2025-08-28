// import React from "react";
// import TeamProjects from "../../../components/TeamProjects.jsx";

// export default function page() {
//   return <TeamProjects />;
// }

import { CommonLayout, images, ProjectList } from '@in-detail/shared';

export default function SingleProjectsAdmin() {
  return (
    <ProjectList
      title="Single Projects"
      projectType="single"
      addProjectRoute="/projects/add-projects"
      LayoutComponent={CommonLayout}
      images={images}
      isMember={true}
    />
  );
}
