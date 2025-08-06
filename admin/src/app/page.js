import { InDetailShared, Login, PROJECT_TYPES } from '@in-detail/shared';

export default function Index() {
  /*
   * Replace the elements below with your own.
   *
   * Note: The corresponding styles are in the ./index.tailwind file.
   */
  return (
    <div>
       <Login projectType={PROJECT_TYPES.ADMIN} />
      
    </div>
  );
}
