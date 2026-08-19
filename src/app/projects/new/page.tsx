import NewProjectForm from "@/features/components/projects/new/newProjectForm";

type PageProps = {
  searchParams: Promise<{
    ownerId?: string;
  }>;
};

export default async function NewProject({
  searchParams,
}: PageProps) {
  const { ownerId } = await searchParams;

  if (!ownerId) {
    return <div>Owner ID is missing.</div>;
  }

  return <NewProjectForm ownerId={ownerId} />;
}