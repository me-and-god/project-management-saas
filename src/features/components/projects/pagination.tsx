"use client";

import { useRouter, useSearchParams } from "next/navigation";

type PageProps = {
    currentPage: number;
    totalPages:number;
    route: string
}

const PaginationDiv = ({currentPage, totalPages, route}: PageProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();


  const updatePage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`/${route}?${params.toString()}`);
  };

  const handlePrevClick = () => {
    if (currentPage > 1) {
      updatePage(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      updatePage(currentPage + 1);
    }
  };

  return (
    <div className="flex justify-center items-center gap-4  mt-10">
      <button
        disabled={currentPage <= 1}
        onClick={handlePrevClick}
        className={`bg-gray-400 p-1 px-2 rounded-[10px] ${
          currentPage <= 1 ? "opacity-30 cursor-not-allowed" : ""
        }`}
      >
        Prev
      </button>

      <p>
        Page {currentPage} of {totalPages}
      </p>

      <button
        disabled={currentPage >= totalPages}
        onClick={handleNextClick}
        className={`bg-gray-400 p-1 px-2 rounded-[10px] ${
          currentPage >= totalPages ? "opacity-30 cursor-not-allowed" : ""
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default PaginationDiv;