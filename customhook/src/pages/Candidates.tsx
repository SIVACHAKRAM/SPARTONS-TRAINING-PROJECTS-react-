// import { dummyCandidates, type Candidate } from '../data/dummyData';
// import './CardPage.css';
// import { useState } from 'react';

// const Candidates = () => {

//   const [searchTerm, setSearchTerm] = useState<string>('');

//   const filteredCandidates = dummyCandidates.filter((c) =>
//     c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     c.position.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const getStatusBadge = (status: Candidate['status']) => {
//     const statusColors: Record<Candidate['status'], string> = {
//       applied: 'blue',
//       interviewing: 'orange',
//       hired: 'green',
//       rejected: 'red',
//     };

//     return (
//       <span className={`status-badge ${statusColors[status]}`}>
//         {status.charAt(0).toUpperCase() + status.slice(1)}
//       </span>
//     );
//   };

//   return (
//     <div className="card-page">
//       <h2>Candidates</h2>
//       <div className="search-bar-container">
//         <div className="search-bar">
//           <span className="search-icon">🔍</span>
//           <input
//             type="text"
//             className="search-input"
//             placeholder="Search candidates by name, email, or position..."
//             // TODO: Implement search functionality
//             value={searchTerm}
//             onChange={(e)=>setSearchTerm(e.target.value)}
//           />
//         </div>
//       </div>
//       <div className="cards-container">
//         {filteredCandidates.map((candidate) => (
//           <div key={candidate.id} className="card">
//             <div className="card-header">
//               <h3 className="card-title">{candidate.name}</h3>
//               {getStatusBadge(candidate.status)}
//             </div>
//             <div className="card-body">
//               <div className="card-field">
//                 <span className="field-label">Email:</span>
//                 <span className="field-value">{candidate.email}</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">Position:</span>
//                 <span className="field-value">{candidate.position}</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">Experience:</span>
//                 <span className="field-value">{candidate.experience} years</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">Applied Date:</span>
//                 <span className="field-value">{candidate.appliedDate}</span>
//               </div>
//               <div className="card-field">
//                 <span className="field-label">ID:</span>
//                 <span className="field-value">#{candidate.id}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Candidates;


import { dummyCandidates, type Candidate } from '../data/dummyData';
import useFilter from '../hooks/useFilter';
import './CardPage.css';


const Candidates = () => {

  const {searchTerm, setSearchTerm, filteredData} = useFilter(dummyCandidates , "name");


  const getStatusBadge = (status: Candidate['status']) => {
    const statusColors: Record<Candidate['status'], string> = {
      applied: 'blue',
      interviewing: 'orange',
      hired: 'green',
      rejected: 'red',
    };

    return (
      <span className={`status-badge ${statusColors[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="card-page">
      <h2>Candidates</h2>
      <div className="search-bar-container">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search candidates by name, email, or position..."
            // TODO: Implement search functionality
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="cards-container">
        {filteredData.map((candidate) => (
          <div key={candidate.id} className="card">
            <div className="card-header">
              <h3 className="card-title">{candidate.name}</h3>
              {getStatusBadge(candidate.status)}
            </div>
            <div className="card-body">
              <div className="card-field">
                <span className="field-label">Email:</span>
                <span className="field-value">{candidate.email}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Position:</span>
                <span className="field-value">{candidate.position}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Experience:</span>
                <span className="field-value">{candidate.experience} years</span>
              </div>
              <div className="card-field">
                <span className="field-label">Applied Date:</span>
                <span className="field-value">{candidate.appliedDate}</span>
              </div>
              <div className="card-field">
                <span className="field-label">ID:</span>
                <span className="field-value">#{candidate.id}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Candidates;







