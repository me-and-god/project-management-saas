import ProjectEditForm from "@/features/components/projects/edit/ProjectEditForm";

type PageParams = {
    params: Promise<{
        projectId: string;
    }>;
};

const ProjectEditPage = async({params,}: PageParams) => {
    const {projectId} = await params;
  return (
        <ProjectEditForm projectId={projectId}/>
  )
}

export default ProjectEditPage;