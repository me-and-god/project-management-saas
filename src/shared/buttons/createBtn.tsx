"use client";
import { useFormStatus } from "react-dom";

type CreateProjectBtnProps = {
  order: string;
};

const CreateProjectBtn = ({ order }: CreateProjectBtnProps) => {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      type="submit"
      className="bg-blue-900 text-white font-semibold p-1 rounded-[10px] px-2 disabled:opacity-50"
    >
      {pending ? `creating ${order}...` : `+ Add ${order}`}
    </button>
  );
};

export default CreateProjectBtn;