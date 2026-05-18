// import { dummyTenants } from '../data/dummyData';
// import { useState } from 'react';
// import './CardPage.css';


// const Tenants = () => {

// const [searchTerm, setSearchTerm] = useState<string>('');

//   const filteredTenants = dummyTenants.filter((t) =>
//     t.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="card-page">
//       <h2>Tenants</h2>
//       <div className="search-bar-container">
//         <div className="search-bar">
//           <span className="search-icon">🔍</span>
//           <input
//             type="text"
//             className="search-input"
//             placeholder="Search tenants by name..."
//             // TODO: Implement search functionality
//             value={searchTerm}
//             onChange={(e)=>setSearchTerm(e.target.value)}
//           />
          
//         </div>
//       </div>
//       <div className="cards-container">
//         {filteredTenants.map((tenant, index) => (
//           <div key={index} className="card tenant-card">
//             <div className="tenant-name">{tenant}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Tenants;





import { dummyTenants } from '../data/dummyData';
import useFilter from '../hooks/useFilter';
import SearchBar from '../components/SearchBar';
import './CardPage.css';


const Tenants = () => {

const {searchTerm, setSearchTerm , filteredData} = useFilter(dummyTenants );


  return (
    <div className="card-page">
      <h2>Tenants</h2>
      <div className="search-bar-container">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <SearchBar
            placeholder="Search tenants by name..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
          {/* <input
            type="text"
            className="search-input"
            placeholder="Search tenants by name..."
            // TODO: Implement search functionality
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
          /> */}
          
        </div>
      </div>
      <div className="cards-container">
        {filteredData.map((tenant, index) => (
          <div key={index} className="card tenant-card">
            <div className="tenant-name">{tenant}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tenants;

