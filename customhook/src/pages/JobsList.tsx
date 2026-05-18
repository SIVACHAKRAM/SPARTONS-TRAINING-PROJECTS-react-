// import { useState } from 'react';  
// import { dummyJobs, type Job } from '../data/dummyData';
// import './CardPage.css';

// const JobsList = () => {

//   const [searchTerm, setSearchTerm] = useState<string>('');
 
//   const filteredJobs = dummyJobs.filter((job) =>
//     job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     job.postedDate.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     job.id.toString().includes(searchTerm)
//   );

//   const getStatusBadge = (status: Job['status']) => {
//     const statusColors: Record<Job['status'], string> = {
//       open: 'green',
//       closed: 'red',
//       draft: 'gray',
//     };

//     return (
//       <span className={`status-badge ${statusColors[status]}`}>
//         {status.charAt(0).toUpperCase() + status.slice(1)}
//       </span>
//     );
//   };

//   const getTypeBadge = (type: Job['type']) => {
//     return (
//       <span className="type-badge">
//         {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
//       </span>
//     );
//   };

//   return (
//     <div className="card-page">
//       <h2>Jobs List</h2>
//       <div className="search-bar-container">
//         <div className="search-bar">
//           <span className="search-icon">🔍</span>
//           <input
//             type="text"
//             className="search-input"
//             placeholder="Search jobs by title, department, or location..."
//             // TODO: Implement search functionality
//             value={searchTerm}
//             onChange={(e)=>setSearchTerm(e.target.value)}
//           />
//         </div>
//       </div>
//       <div className="cards-container">
//         {filteredJobs.map((job) => (
//           <div key={job.id} className="card">
//             <div className="card-header">
//               <h3 className="card-title">{job.title}</h3>
//               <div className="badges-group">
//                 {getStatusBadge(job.status)}
//                 {getTypeBadge(job.type)}
//               </div>
//             </div>
//             <div className="card-body">
//               <div className="card-field">
//                 <span className="field-label">Department:</span>
//                 <span className="field-value">{job.department}</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">Location:</span>
//                 <span className="field-value">{job.location}</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">Applicants:</span>
//                 <span className="field-value">{job.applicants}</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">Posted Date:</span>
//                 <span className="field-value">{job.postedDate}</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">ID:</span>
//                 <span className="field-value">#{job.id}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default JobsList;



import useFilter from '../hooks/useFilter';
import { dummyJobs, type Job } from '../data/dummyData';
import './CardPage.css';

const JobsList = () => {

  const {searchTerm, setSearchTerm, filteredData} = useFilter(dummyJobs , "title");

 

  const getStatusBadge = (status: Job['status']) => {
    const statusColors: Record<Job['status'], string> = {
      open: 'green',
      closed: 'red',
      draft: 'gray',
    };

    return (
      <span className={`status-badge ${statusColors[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getTypeBadge = (type: Job['type']) => {
    return (
      <span className="type-badge">
        {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
      </span>
    );
  };

  return (
    <div className="card-page">
      <h2>Jobs List</h2>
      <div className="search-bar-container">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search jobs by title, department, or location..."
            // TODO: Implement search functionality
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="cards-container">
        {filteredData.map((job) => (
          <div key={job.id} className="card">
            <div className="card-header">
              <h3 className="card-title">{job.title}</h3>
              <div className="badges-group">
                {getStatusBadge(job.status)}
                {getTypeBadge(job.type)}
              </div>
            </div>
            <div className="card-body">
              <div className="card-field">
                <span className="field-label">Department:</span>
                <span className="field-value">{job.department}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Location:</span>
                <span className="field-value">{job.location}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Applicants:</span>
                <span className="field-value">{job.applicants}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Posted Date:</span>
                <span className="field-value">{job.postedDate}</span>
              </div>
              <div className="card-field">
                <span className="field-label">ID:</span>
                <span className="field-value">#{job.id}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobsList;
