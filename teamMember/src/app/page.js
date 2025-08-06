

import {  Login, PROJECT_TYPES } from '@in-detail/shared';
export default function Index() {
  /*
   * Replace the elements below with your own.
   *
   * Note: The corresponding styles are in the ./index.tailwind file.
   */
  return (
    <div>
      <div className="wrapper">
      <Login  projectType={PROJECT_TYPES.TEAM_MEMBER}/>
      </div>
    </div>
  );
}
