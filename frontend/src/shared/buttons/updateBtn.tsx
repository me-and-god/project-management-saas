"use client";

import { useFormStatus } from "react-dom";

type Props = {
  order: string;
}

const UpdateProjectBtn = ({order,}:Props) => {
    const { pending } = useFormStatus();

  return (
    <button disabled={pending} type="submit" className="bg-blue-900 text-white font-semibold p-1 rounded-[10px] px-3">
        {pending? `updating ${order} . . .` : `update ${order}`}
    </button>
  )
}

export default UpdateProjectBtn;