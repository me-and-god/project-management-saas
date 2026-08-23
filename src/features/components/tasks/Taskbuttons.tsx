import { DeleteTask } from '@/lib/repositories/task.repository';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PenLine, Trash2 } from 'lucide-react';

type Props = {
  projectId: string;
  taskId: string;
};

const TaskButtons = ({ projectId, taskId }: Props) => {

  // 1. Define Server Action
  async function handleDelete() {
    'use server';

    // Delete task from database
    await DeleteTask({projectId, taskId});

    // Refresh the project page data and redirect back to project details
    revalidatePath(`/projects/${projectId}/tasks`);
    redirect(`/projects/${projectId}/tasks`);
  }

  return (
    <div className="flex gap-10 mt-20 justify-end px-20">
      {/* Navigation Link for editing */}
      <Link
        href={`/projects/${projectId}/tasks/${taskId}/edit`}
        className="flex gap-1 font-bold py-1 px-3 rounded-[10px] "
        >
          <PenLine />
          Edit
      </Link>

      {/* Form Action for deletion */}
      <form action={handleDelete}>
        <button
          type="submit"
          className=" flex gap-1 border-2 border-red-500  text-red-500 font-bold py-1 px-3 rounded-[10px]"
              >
                <Trash2 />
                Delete
        </button>
      </form>
    </div>
  );
};

export default TaskButtons;


 