'use client';

import React, { useContext } from "react";
import ReactPaginate from "react-paginate";
import { UserContext } from "../Context/UserContext";

const Pagination = ({ totalRecords, limit, offset, onPageChange }) => {
  const { isLoading } = useContext(UserContext);

  const pageCount = Math.ceil(totalRecords / limit);

  return (
    <div className="mt-8 mb-8">
      {totalRecords !== 0 && pageCount > 1 && !isLoading && (
        <ReactPaginate
          previousLabel={"«"}
          nextLabel={"»"}
          breakLabel={"..."}
          pageCount={pageCount}
          forcePage={offset}
          marginPagesDisplayed={2}
          pageRangeDisplayed={3}
          onPageChange={onPageChange}
          containerClassName="flex gap-1 justify-start text-[14px]"
          disabledClassName="opacity-50 hidden cursor-not-allowed"
          pageLinkClassName="px-[12px] py-[8px] border rounded border-[#ddd] text-[#2b345f] cursor-pointer"
          activeLinkClassName="px-[12px] py-[8px] bg-[#2489b3] text-white border-[#2489b3] rounded"
          previousLinkClassName="px-[12px] py-[8px] border border-[#ddd] text-[#2b345f] cursor-pointer rounded"
          nextLinkClassName="px-[12px] py-[8px] border border-[#ddd] text-[#2b345f] cursor-pointer rounded"
        />
      )}
    </div>
  );
};

export default Pagination;
export { Pagination };
