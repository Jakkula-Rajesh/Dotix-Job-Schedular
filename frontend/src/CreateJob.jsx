import { useState } from 'react';
import { createJob } from './api';

function CreateJob({ refresh }) {
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState('Low');
  const [payload, setPayload] = useState('{}');

  const submitJob = async () => {
    await createJob({
      taskName,
      priority,
      payload: JSON.parse(payload)
    });
    setTaskName('');
    setPayload('{}');
    refresh();
  };

  return (
  <div className="mb-8">
    <h2 className="text-lg font-semibold mb-4">Create Job</h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <input
        className="border rounded px-3 py-2"
        placeholder="Task Name"
        value={taskName}
        onChange={e => setTaskName(e.target.value)}
      />

      <select
        className="border rounded px-3 py-2"
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button
        onClick={submitJob}
        className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
      >
        Create Job
      </button>
    </div>

    <textarea
      className="border rounded px-3 py-2 mt-4 w-full"
      rows="3"
      placeholder="Designation Payload (JSON)"
      value={payload}
      onChange={e => setPayload(e.target.value)}
    />
  </div>
);

}

export default CreateJob;
