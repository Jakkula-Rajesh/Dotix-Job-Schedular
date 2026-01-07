import { runJob } from './api';

function JobList({ jobs, refresh }) {
  return (
  <div>
    <h2 className="text-lg font-semibold mb-4">Jobs</h2>

    <div className="overflow-x-auto">
      <table className="w-full border border-gray-200 rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Task</th>
            <th className="p-3 text-left">Priority</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map(job => (
            <tr key={job.id} className="border-t">
              <td className="p-3">{job.taskName}</td>
              <td className="p-3">{job.priority}</td>
              <td className="p-3">
                <span
                  className={`px-3 py-1 rounded-full text-sm text-white ${
                    job.status === 'pending'
                      ? 'bg-yellow-500'
                      : job.status === 'running'
                      ? 'bg-blue-500'
                      : 'bg-green-600'
                  }`}
                >
                  {job.status}
                </span>
              </td>
              <td className="p-3">
                {job.status === 'pending' && (
                  <button
                    onClick={() => {
                      runJob(job.id);
                      refresh();
                    }}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Run
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

}

export default JobList;
