"use client";

import { useRouter, useSearchParams } from "next/navigation"



const TaskFIlterForm = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const params = new URLSearchParams(searchParams);

    function handleChange(value:string) {
        updateParam("search", value.toString())
    }

    function updateParam(key:string, value:string) {

        if ( value) {
            params.set(key, value);
        } else {
            params.delete(key)
        }

        router.push(`/tasks?${params.toString()}`);
    }
  return (
        <div className="flex justify-between mt-10">
      <input type="text" onChange={(e) => handleChange(e.target.value)} name="search" placeholder="search task" className="w-100 p-1.5 px-3 bg-gray-200 font-black"/>

      <div className="flex gap-10">

        <div>
          <label htmlFor="status" className="font-semibold">Status: </label>
          <select name="status" className="bg-gray-200 rounded-[5px]" defaultValue={searchParams.get("status") ?? "" } onChange={(e)=> updateParam("status", e.target.value)}>
            <option value="">All</option>
            <option value="PENDING">pending</option>
            <option value="IN_PROGRESS">in progress</option>
            <option value="DONE">complete</option>
          </select>
        </div>

        <div>
          <label htmlFor="priority" className="font-semibold">Priority: </label>
          <select name="priority" defaultValue={searchParams.get("priority") ?? "" } className="bg-gray-200 rounded-[5px]" onChange={(e)=> updateParam("priority", e.target.value)}>
            <option value="">All</option>
            <option value="HIGH">high</option>
            <option value="MEDIUM">medium</option>
            <option value="LOW">low</option>
          </select>
        </div>

        <div>
          <label htmlFor="sort" className="font-semibold">Sort: </label>
          <select name="sort" defaultValue={searchParams.get("sort") ?? "" } className="bg-gray-200 rounded-[5px]" onChange={(e)=> updateParam("sort", e.target.value)}>
            <option value="">sort by</option>
            <option value="latest">latest</option>
            <option value="oldest">oldest</option>
          </select>
        </div>

      </div>
    </div>
  )
}

export default TaskFIlterForm