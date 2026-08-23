
import ForNewPr from '@/features/components/projects/ForNewPr';
import ProjectSection from '@/features/components/projects/projectSection';
import SearchForm from '@/features/components/projects/SearchForm';
import { getFilterUsers } from '@/lib/repositories/user.repository';
import LoadingSkelton from '@/shared/buttons/loadingSkelton';
import { Suspense } from 'react';


type PageProps = {
  searchParams: Promise<{
    search  : string;
    sort  : string;
    page:string;
  }>;
}

const ProjectsPage = async({ searchParams } : PageProps) => {
    const { search, sort, page } = await searchParams;

  // 1. Derive page directly from the URL query params (default to 1)
  const currentPage = Number(page) || 1;


    const email = "routhsuprakash1@gmail.com";
    const user = await getFilterUsers(email);

    console.log(user)
    if (!user) {
      return (
        <div className='flex justify-center items-center h-screen '>
          <p>User not found</p>
        </div>
      );
    }

    

  return (
    <div className="w-full  text-black flex flex-col gap-20 px-10">
      <div className='flex justify-between w-full items-center'>
        <div className='flex flex-col gap-3'>
          <p className='text-3xl font-black'>Projects</p>
          <p className='font-semibold'>Manage all your projects in one place.</p>
        </div>
        <ForNewPr ownerId={user.id}/>
      </div>

      <SearchForm/>
      <Suspense fallback={LoadingSkelton("Projects")}>
          <ProjectSection search={search} sort={sort} currentPage={currentPage}/>
      </Suspense>
    </div>
  )
}

export default ProjectsPage;