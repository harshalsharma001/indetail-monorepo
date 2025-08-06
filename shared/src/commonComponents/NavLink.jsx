"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, matchPath, icon, label, setIsOpen }) {
  const pathname = usePathname();
  const isActive = Array.isArray(matchPath)
    ? matchPath.some(path => pathname.startsWith(path))
    : pathname.startsWith(matchPath || href);
    
  const handleClick = () => {
    const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
    if (isSmallScreen && setIsOpen) {
      setTimeout(() => {
        setIsOpen(false);
      }, 100);
    }
  };
  return (
    <Link
      onClick={handleClick}
      href={href}
      className={`flex items-center px-7 py-3 transition-colors text-navLinkColor ${
        isActive
          ? " bg-[#d4d4d4]"
          : " hover:text-[#1d627f]"
      }`}
    >
      {/* <span className={`mr-4`}>
        <img src={icon} alt={`${label} icon`} width={16} height={16} />
      </span> */}

         <span className="mr-4 text-[18px] flex items-center justify-center">
        {icon}
      </span>
      <span className="font-normal">{label}</span>
    </Link>
  );
}
