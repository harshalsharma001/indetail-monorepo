'use client';

import React from 'react';
import Link from 'next/link';
import { images } from '@in-detail/shared';
import Image from 'next/image';

export default function NotFound({ redirectPath = '/', buttonText = 'Back to Login' }) {
  return (
    <div className="commonPadding mt-[100px] mb-[80px]">
      <div className="mt-[100px]">
        <div className="flex items-center justify-center">
          <strong className="text-[146px] font-bold m-0 text-black">4</strong>
          <Image
            src={images.notFound}
            alt="img"
            width={1000}
            height={1000}
            className="w-full max-w-[110px] h-[120px]"
          />
          <strong className="text-[146px] font-bold m-0 text-black">4</strong>
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-[22px] font-bold mb-[10px] uppercase text-black">
          Oops! Page Not Found
        </h2>
        <p className="text-lightBlack font-normal text-[15px] leading-[26px]">
          Sorry but the page you are looking for does not exist, or has been removed.
        </p>

        <div className="mt-7 mb-[50]">
          <Link
            href={redirectPath}
            className="text-[20px] font-semibold text-white bg-blueShade rounded-[25px] px-5 py-4"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </div>
  );
}
