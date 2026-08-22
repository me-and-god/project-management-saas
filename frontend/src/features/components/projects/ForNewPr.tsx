"use client";

import { Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

type PageProps = {
    ownerId: string;
};


const ForNewPr = ({ownerId}:PageProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    function handleClick() {
        const params = new URLSearchParams(searchParams);

        params.set("ownerId", ownerId);

        router.push(`/projects/new?${params.toString()}`);
    }

  return (
      <button className={` text-white bg-blue-800 font-bold p-2 rounded-2xl  cursor-pointer flex  gap-2 border-2 hover:scale-110 hover:bg-white hover:text-gray-600 hover:font-black `} onClick={handleClick}>
        <Plus strokeWidth={5}/>Create New Project
      </button>
  )
}

export default ForNewPr;