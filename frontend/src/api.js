// frontend/src/api.js

export const getJobs = async () => {
  const res = await fetch('/jobs');
  if (!res.ok) {
    throw new Error('Failed to fetch jobs');
  }
  return res.json();
};

export const createJob = async (data) => {
  const res = await fetch('/jobs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error('Failed to create job');
  }
};

export const runJob = async (id) => {
  const res = await fetch(`/run-job/${id}`, {
    method: 'POST',
  });

  if (!res.ok) {
    throw new Error('Failed to run job');
  }
};
