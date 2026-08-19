"use client"

import { useRouter, useSearchParams } from "next/navigation"




const SearchForm = () => {
    const router = useRouter();
    const searchParams = useSearchParams();


    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        const value = event.target.value;

        updateParam("search", value);
    };


    function updateParam(key: string, value: string) {
        const params =new URLSearchParams(searchParams);

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        router.push(`/projects?${params.toString()}`);
    }

  return (
    <div  className=" flex justify-between gap-10 px-10">
        <input type="text" name="search" onChange={handleChange} className="bg-white outline-none border-2 w-100 rounded-[10px] p-1 text-center font-black" placeholder="search" />

        <select name="sort"  defaultValue={searchParams.get("sort") ?? "" } onChange={(e) => updateParam("sort", e.target.value)} className="bg-gray-400 outline-none rounded-[10px]">
            <option value="">sort by</option>
            <option value="newest">latest</option>
            <option value="oldest">oldest</option>
        </select>

    </div>
  )
}

export default SearchForm;