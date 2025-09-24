'use client';
// import { deleteCookie } from "cookies-next";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef, useCallback, useContext } from 'react';
import { images } from '../utils/Images';
import { clearUserData, fetchSettings } from '../redux/slices/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { STATUS_MSG } from '../utils/statusMsg';
import { STATUS_CODES } from '../utils/statusCode';
import { adminLogout, memberLogout } from '../services/APIClient';
import { UserContext } from '../Context/UserContext';
import { PROJECT_TYPES } from '../utils/Constant';
import Toster from '../utils/Toaster';

export default function CommonHeader({ setIsSidebarOpen }) {
  const router = useRouter();

  const dispatch = useDispatch();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { setIsLoading } = useContext(UserContext);
  const userDetail = useSelector((state) => state.user.userDetail);
  const userType = useSelector((state) => state.user.userDetail?.type);
  const colors = useSelector((state) => state.user.colors);

  // useEffect(() => {
  //   if (!colors || Object.keys(colors).length === 0) {
  //     dispatch(fetchSettings());
  //   }

  //   const intervalId = setInterval(() => {
  //     dispatch(fetchSettings());
  //   }, 5 * 60 * 1000);

  //   return () => clearInterval(intervalId);
  // }, [dispatch]);

  useEffect(() => {
    dispatch(fetchSettings());

    // Keep refreshing every 5 minutes
    const intervalId = setInterval(() => {
      dispatch(fetchSettings());
    }, 5 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [dispatch]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleProfileClick = () => {
    router.push('/profile');
    setIsDropdownOpen(false);
  };

  const handleLogoutClick = useCallback(async () => {
    try {
      setIsLoading(true);
      let response = null;
      if (userType === PROJECT_TYPES.ADMIN) {
        response = await adminLogout();
      } else if (userType === PROJECT_TYPES.TEAM_MEMBER) {
        response = await memberLogout();
      }

      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        dispatch(clearUserData());
        router.push('/');
        setIsDropdownOpen(false);
      } else {
        Toster(STATUS_MSG[response?.data?.code]);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [dispatch, router, setIsDropdownOpen, setIsLoading]);

  return (
    <div className="h-[70px] fixed top-0 left-0 right-0 z-50 w-full flex items-center px-4 sm:px-6 lg:px-8 justify-between bg-[#1D627F]">
      <div className="flex items-center min-w-0">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="text-white md:hidden mr-3 p-1 hover:bg-white/10 rounded transition-colors"
          aria-label="Open sidebar"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Logo */}

        <div
          className="w-[120px] h-[30px] sm:w-[150px] cursor-pointer sm:h-[35px] md:w-[175px] md:h-[41px] relative flex-shrink-0"
          onClick={() =>
            userType === PROJECT_TYPES.ADMIN
              ? router.push('/dashboard')
              : router.push('/team-dashboard')
          }
        >
          <Image
            src={images.logoHeader}
            alt="Company Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* User Profile Dropdown */}
      <div className="relative flex-shrink-0" ref={dropdownRef}>
        <button
          className="flex items-center cursor-pointer group hover:bg-white/10 rounded-lg px-2 py-1 transition-colors"
          onClick={handleDropdownToggle}
          aria-label="User menu"
        >
          {/* Avatar */}
          <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 bg-white rounded-full mr-2 sm:mr-3 flex items-center justify-center overflow-hidden flex-shrink-0">
            <Image
              src={
                userDetail?.profileIcon
                  ? userDetail?.profileIcon
                  : images.logoHeader
              }
              alt="User avatar"
              width={36}
              height={36}
              className="rounded-full object-cover"
            />
          </div>

          {/* Name - Hidden on small screens */}
          <span className="hidden sm:block mr-2 text-[14px] sm:text-[16px] text-white font-medium truncate max-w-[120px]">
            {userType === 'admin'
              ? userDetail?.name || 'Guest'
              : userType === 'teamMember'
              ? userDetail?.firstName || 'Guest'
              : 'Guest'}
          </span>

          {/* Dropdown Arrow */}
          <Image
            src={images.iconDropdown}
            alt="dropdown"
            width={10}
            height={6}
            className={`transition-transform duration-200 flex-shrink-0 ${
              isDropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-[70]">
            <div className="sm:hidden px-4 py-2 border-b border-gray-200">
              <span className="text-sm font-medium text-gray-900">
                {userType === 'admin'
                  ? userDetail?.name || 'Guest'
                  : userType === 'teamMember'
                  ? userDetail?.firstName || 'Guest'
                  : 'Guest'}
              </span>
            </div>

            {userType === 'teamMember' && (
              <>
                <button
                  onClick={handleProfileClick}
                  className="w-full text-left px-4 py-1 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Edit Profile
                </button>

                <hr className="my-1 border-gray-200" />
              </>
            )}

            <button
              onClick={handleLogoutClick}
              className="w-full text-left px-4 py-1 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
