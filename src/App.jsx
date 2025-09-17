import {Link} from 'react-router-dom';
import {useState,useEffect} from 'react';
import './App.css';
import {useJobs} from './JobContext.jsx';

function App() {
const {jobs,DelJobs} = useJobs();
const [filters,setfilters]= useState([]);
const [selectedlabel,setselectedlabel]= useState();
const [darkmode,setdarkmode] = useState(false);

function JobFilter({setfilters, setselectedlabel, selectedlabel}){
  return(
  <div id = "filtertype">
    <label>Select Filter Type:</label>
    <select
    value = {selectedlabel} 
    onChange={(e)=> {
      e.preventDefault();
      const selected = Array.from(e.target.selectedOptions).map((opt) => opt.value)
      if (selected.includes("")){
        setfilters([]);
        setselectedlabel("All Jobs");
      } else {
        setfilters(selected);
        setselectedlabel(selected[0]);  
      }
    }}>
      <option value="">All Jobs</option>
      <option value ="Part-Time">Part-Time</option>
      <option value ="Full-Time">Full-Time</option>
      <option value ="Applied">Applied</option>
      <option value ="Apply">New</option>
    </select>
  </div>  
  );
}

const filterJobs = filters.length>0 ? jobs.filter((job) => filters.includes(job.type) || filters.includes(job.stat)) : jobs;

const switchmode = () => {
    setdarkmode(!darkmode);
    if(!darkmode){
      document.body.style.backgroundColor = "black";
      document.body.style.color = "#F9FAFB";
    } else {
      document.body.style.backgroundColor = "#F9FAFB";
      document.body.style.color = "black";
    }
  }; 

  return (
    <>
    <div id= "topdiv">
    <div className='buttonrow'>
    <button onClick={switchmode} className= "dark">
    {darkmode ? 'Light Mode' : 'Dark Mode'}
    </button>
    <Link to="/add-job">
    <button className="job">Add New Job</button>
    </Link> 
    </div>
    </div>
    <div className='filter'>
    <JobFilter setfilters={setfilters} setselectedlabel={setselectedlabel} selectedlabel={selectedlabel}/>
    </div>
    <div className='Posting'>JOB POSTINGS: </div> 
    <ShowJobs jobs={filterJobs} DelJobs={DelJobs}/>
    </>
  )
}

function ShowJobs({jobs, DelJobs}){
  const {updatejobstatus} = useJobs();

  const HandleApply = (id) => {
    updatejobstatus(id,"Applied");
  };
  return(
    <div>
      {jobs.map((job) => (
      <div className = "showjobs" key = {job.id}>
      <div className='titlecompany'>
      <div className='titledate'>  
      <p className='title'>{job.title}</p>
      <p className='date'>End Date: {job.closedate}</p> 
      </div>
      <p className='company'>{job.companyname}</p>
      </div>
      <div className='decription'>
      <p className='jdescription'>Job Description:</p>
      <p className='type'>Posting: {job.type}</p>
      <p className='maindescription'> {job.description}</p>
      </div>
      <div className='Buttons'>
      <button className={`status ${job.stat === "Applied" ? "applied" : ""}`} disabled = {job.stat === "Applied"} onClick={() => HandleApply(job.id)}>{job.stat}</button>
      <button onClick={() => DelJobs(job.id)} className='delete'> Delete Job</button>
      </div>
      </div>))}
    </div>
)
}

export default App
