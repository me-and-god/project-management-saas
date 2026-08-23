import RedirectToDashboard from "@/features/components/landing-page/redirectBtn";


export default  function Home() {

  return (
    <div className="flex flex-col gap-10 h-screen  justify-center items-center">
      <h1 className="text-6xl font-extrabold ">Project Management system</h1>
      <RedirectToDashboard/>
    </div>
  );
}


