function JobDetail({ job }) {
  return (
    <pre>{JSON.stringify(job, null, 2)}</pre>
  );
}

export default JobDetail;
