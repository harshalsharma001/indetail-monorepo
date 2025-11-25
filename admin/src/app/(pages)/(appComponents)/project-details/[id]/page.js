import { CommonProjectDetails } from '@in-detail/shared';

export default function Page({ params }) {
  const { id } = params;
  console.log(JSON.stringify(params), 'params');
  return <CommonProjectDetails id={id} isShowMemberLog={true} />;
}
