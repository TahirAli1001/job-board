import { createContext, useContext, useState, useEffect } from "react";
const JobContext = createContext();

export function JobProvider({children}){
  const [jobs,setjobs] = useState([]);

  function addJob(title, companyname,closedate,type,description,stat = "Apply"){
  setjobs(PrevJobs => {
  const NewId = PrevJobs.length > 0 ? PrevJobs[PrevJobs.length - 1].id + 1: 1;
  const job = {id:NewId, title, companyname, closedate, type, description, stat};
  return [...PrevJobs,job]
  ;});
}

function updatejobstatus(id){
  setjobs(prev => prev.map(job => job.id === id ? {...job,stat:"Applied"} : job));
}


function DelJobs(MatchId){
  setjobs(PrevJobs => PrevJobs.filter(job => job.id !== MatchId))
}

useEffect (() => {
  addJob("Software Eng", "Microsoft", "2025-12-31", "Full-Time", "Student Co-op");
  addJob("Mechatronic Eng", "XYZ company", "2026-11-11", "Full-Time", "This is full-time job for junior developers", "Applied");
}, []);

return(
  <JobContext.Provider value={{jobs, addJob, DelJobs, updatejobstatus}}>
    {children}
  </JobContext.Provider>
);
}
export function useJobs(){
  return useContext(JobContext);
}