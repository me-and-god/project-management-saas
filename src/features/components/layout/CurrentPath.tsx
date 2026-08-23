"use client";

import { usePathname } from "next/navigation";

const CurrentPath = () => {
    const pathname =  usePathname();

  return (
        <div className="w-[70%] text-3xl text-white font-extrabold pl-10">
            {pathname.startsWith("/projects/new") ? (
                <h1>Create Project</h1>
            ) : pathname.endsWith("/edit") ? (
                <h1>Edit page</h1>
            ) : pathname.startsWith("/projects/") ? (
                    <h1>Project</h1>
            ) : pathname.startsWith("/projects") ? (
                    <h1>Projects page</h1>
            ) : (
                <h1>hello</h1>
            )
        }
        </div>
  )
}

export default CurrentPath