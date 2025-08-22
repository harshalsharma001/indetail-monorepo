'use client';
import { MdDashboard } from 'react-icons/md';
import NavLink from '../commonComponents/NavLink';
import { usePathname, useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { PROJECT_TYPES } from '../utils/Constant';

export default function CommonSidebar({ setIsOpen, isOpen }) {
  const pathname =
    typeof window !== 'undefined' ? window.location.pathname : '';
  const searchParams =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;
  const typeParam = searchParams ? searchParams.get('type') : null;

  // Helper to determine matchPath for add-projects
  const singleMatch = ['/projects/single-projects-admin'];
  const repeatingMatch = ['/projects/repeating-projects-admin'];
  if (pathname === '/projects/add-projects') {
    if (typeParam === 'repeating') {
      repeatingMatch.push('/projects/add-projects');
    } else {
      singleMatch.push('/projects/add-projects');
    }
  }

  const userType = useSelector((state) => state.user.userDetail?.type);
  const isAdmin = userType === PROJECT_TYPES.ADMIN;
  const isTeamMember = userType === PROJECT_TYPES.TEAM_MEMBER;

  return (
    <aside
      className={`fixed top-[70px] left-0 z-40 w-64 h-[calc(100vh-70px)] font-Figtree text-base font-medium transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 overflow-y-auto`}
      style={{
        background:
          'linear-gradient(180deg, rgba(231, 231, 231, 1) 0%, rgba(245, 245, 245, 1) 100%)',
      }}
    >
      {/* Mobile Close Button */}
      <button
        onClick={() => setIsOpen(false)}
        className="md:hidden text-black absolute right-4 w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
        aria-label="Close sidebar"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Navigation */}
      <nav className="pt-8 pb-6 px-0">
        {isAdmin && (
          <>
            <NavLink
              href="/dashboard"
              matchPath="/dashboard"
              icon={<MdDashboard />}
              label="Dashboard"
              setIsOpen={setIsOpen}
            />
            <NavLink
              href="/clients/clients-admin"
              matchPath="/clients"
              icon={<MdDashboard />}
              label="Clients"
              setIsOpen={setIsOpen}
            />
            <NavLink
              href="/projects/single-projects-admin"
              matchPath={singleMatch}
              icon={<MdDashboard />}
              label="Single Projects"
              setIsOpen={setIsOpen}
            />
            <NavLink
              href="/projects/repeating-projects-admin"
              matchPath={repeatingMatch}
              icon={<MdDashboard />}
              label="Repeating Projects"
              setIsOpen={setIsOpen}
            />

            <NavLink
              href="/team-members/team-member-list"
              matchPath="/team-member"
              icon={<MdDashboard />}
              label="Team Members"
              setIsOpen={setIsOpen}
            />
            <NavLink
              href="/settings/settings-admin"
              matchPath="/settings"
              icon={<MdDashboard />}
              label="Settings"
              setIsOpen={setIsOpen}
            />
          </>
        )}

        {/* member  */}

        {isTeamMember && (
          <>
            <NavLink
              href="/team-dashboard"
              matchPath="/team-dashboard"
              icon={<MdDashboard />}
              label="Dashboard"
              setIsOpen={setIsOpen}
            />
            <NavLink
              // href="/projects"
              href=""
              matchPath="/projects"
              icon={<MdDashboard />}
              label="Projects"
              setIsOpen={setIsOpen}
            />
            <NavLink
              href="/clients/clients-admin"
              matchPath="/clients"
              icon={<MdDashboard />}
              label="Clients"
              setIsOpen={setIsOpen}
            />
          </>
        )}
      </nav>
    </aside>
  );
}
