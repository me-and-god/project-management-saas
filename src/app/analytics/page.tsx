type AnalyticsResponse = {
  id?: number;
  title?: string;
  description?: string;
  priority? : "HIGH" | "LOW" | "MEDIUM";
  status?: string;
  detail?: Array<{ msg?: string }> | string;
};

const AnalyticsPage = async () => {
  let data: AnalyticsResponse | null = null;
  let errorMsg: string | null = null;

  try {
    const response = await fetch("http://127.0.0.1:8000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "sshdsfsd",
        description: "I am an alterative method",
        priority: "LOW"
      }),
      // Next.js fetch caching control
      cache: "no-store", 
    });

    data = await response.json();

    if (!response.ok) {
      // FastAPI returns validation errors in data.detail (array or string)
      if (Array.isArray(data?.detail)) {
        errorMsg = data.detail[0]?.msg || "Validation error occurred";
      } else if (typeof data?.detail === "string") {
        errorMsg = data.detail;
      } else {
        errorMsg = "Something went wrong";
      }
    }
  } catch (err) {
    errorMsg = "Failed to connect to FastAPI backend server.";
  }

  return (
    <div className="p-6">
      {/* Error state */}
      {errorMsg && (
        <div className="text-red-500 bg-red-50 p-3 rounded">
          <p>Error: {errorMsg}</p>
        </div>
      )}

      {/* Success state */}
      {data?.title && (
        <div className="text-green-600 bg-green-50 p-3 rounded">
          <p>Project Name: {data.title}</p>
          <p>Description: {data.description}</p>
          <p>Priority: {data.priority}</p>
          <p>Status: {data.status}</p>
          <p>Id: {data.id}</p>
        </div>
      )}
    </div>
  );
};

export default AnalyticsPage;