import { useEffect, useState } from 'react';
import { getJobs } from './api';
import CreateJob from './CreateJob';
import JobList from './JobList';

function App() {
  const [jobs, setJobs] = useState([]);

  const loadJobs = async () => {
    const data = await getJobs();
    setJobs(data);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6">
        
        <h1 className="text-2xl font-bold text-center mb-6">
          Dotix Job Scheduler
        </h1>

        <CreateJob refresh={loadJobs} />
        <JobList jobs={jobs} refresh={loadJobs} />

      </div>
    </div>
  );
}

export default App;
