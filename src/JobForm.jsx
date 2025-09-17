import {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useJobs } from './JobContext.jsx'
import './JobForm.css';

export default function JobForm() {
const {addJob} = useJobs();
const navigate = useNavigate();

const [formdata,setformdata]= useState({
  title:'',
  companyname:'',
  closedate:'',
  type:'',
  description: ''
})

const HandleChange= (e) => {
  setformdata({... formdata,[e.target.name]:e.target.value})
}

const HandleHome = (e) => {
  navigate('/')
}

const HandleSubmit= (e) => {
  e.preventDefault();
  addJob(formdata.title, formdata.companyname, formdata.closedate, formdata.type, formdata.description);
  navigate('/')
}

const HandleReset = (e) => {
  e.preventDefault();
  setformdata({
  title:'',
  companyname:'',
  closedate:'',
  type:'',
  description: ''
  });
}

return(
<form onSubmit={HandleSubmit}>
<div className='home'>
      <button onClick={HandleHome} type ="button" className='homebutton'>Back to Home</button>
</div>
      <p className='jobtitle'><label>Title: </label></p>
      <p className='inputtitle'><input placeholder='Enter Job Title' name ="title" value={formdata.title} onChange={HandleChange}/></p>
      <p className='companytitle'><label>Company Name: </label></p>
      <p className='companyinput'><input placeholder='Enter Company Name'name = "companyname" value={formdata.companyname} onChange={HandleChange}/></p>
      <p className='jobdate'><label>Job End date: </label></p>
      <p className='closedate'><input type = "date" name = "closedate" value={formdata.closedate} onChange={HandleChange}/></p>
      <div>
      <p className='posting'><label>Type: </label></p>
      <input type="radio" name = "type" value = "part-time" onChange={HandleChange}/>
      <label>Part-Time</label>
      <input type="radio" name = "type" value = "full-time" onChange={HandleChange}/>
      <label>Full-Time</label>
      </div>
      <div>
      <p className='jobdescrip'><label>Job Description: </label></p>
      <p className='jobdescriptioninput'><textarea placeholder='Enter job Description' name = "description" value={formdata.description} onChange={HandleChange}/></p>  
      </div>
      <div className='buttons'>
      <button id="reset" onClick={HandleReset} type ="button">Reset</button>
      <button type="submit" id='submitbtn'>Submit</button>
      </div>
    </form>
);
}