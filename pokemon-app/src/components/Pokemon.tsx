// import { useEffect , useState}from "react";
// interface PokemonInfo{
//     name:string;
//     id:number;
//     image:string;
//     types:string[];
// }
// function fetchPokemon(){
//     const [list, setList] = useState<PokemonInfo[]>([]);
//     const [open, setOpen] = useState(false);
//     const [selected , setSelected] = useState<PokemonInfo | null>(null);
//     useEffect(()=>{
//         async function fetchData(){
//             const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
//             const data = await res.json();
//             const results = data.results;
//             const finalData : PokemonInfo[]=[];

//             for (let item of data.results){
//                 const response = await fetch(item.url);
//                 const poke = await response.json(); 

//                 finalData.push({
//                     id:poke.id,
//                     name:poke.name,
//                     image:poke.sprites.front_default,
//                     types:poke.types.map((t:any)=> t.type.name),
//                });
//             }
//             setList(finalData);
//         }
//           fetchData();

//     },[]); 
//      function openDialog(item: PokemonInfo){
//         setSelected(item);
//         setOpen(true);
//      }


//     return(
//         <>
//         <div className="headingClass">
//            <h1>Kanto Pokemon </h1>
//         </div>

//         <div className="mainClass">
//             {list.map((p) => (
//             <div className="Img1" key={p.id} onClick={() => openDialog(p)}
//             style={{ cursor: "pointer" }}>
//              <img src={p.image} alt={p.name}></img>
//              <p>{p.name}</p>
//              <p>#{p.id}</p>
//              <ol>
//                 {p.types.map((type)=>(
//                     <ol key={type}>{type}</ol>
//               ))}
//             </ol>
//           </div>
//         ))}
//         </div>


//       {/* DIALOG BOX */}
//       {open && selected && (
//         <div style={overlayStyle} onClick={() => setOpen(false)}>
//           <div style={dialogStyle} onClick={(e) => e.stopPropagation()}>
//             <h2>{selected.name.toUpperCase()}</h2>

//             {/* Show Image */}
//             <img
//               src={selected.image}
//               alt={selected.name}
//               style={{ width: "150px", height: "150px" }}
//             />

//             {/* Types */}
//             <h3>Types:</h3>
//             <ul>
//               {selected.types.map((t) => (
//                 <li key={t}>{t}</li>
//               ))}
//             </ul>

//             <button onClick={() => setOpen(false)}>Close</button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }  
// export default fetchPokemon;

// const overlayStyle = {
//   position: "fixed" as const,
//   top: 0,
//   left: 0,
//   width: "100%",
//   height: "100%",
//   background: "rgba(0,0,0,0.5)",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
// };

// const dialogStyle = {
//   background: "white",
//   padding: 20,
//   borderRadius: 12,
//   width: 280,
//   textAlign: "center" as const,
// };
// /**  --------------------------------------------- */
// // return(
// //         <>
// //         <div className="headingClass">
// //            <h1>Kanto Pokemon </h1>
// //         </div>

// //         <div className="Img1">
// //              <img src="" alt="bukdsaur"></img>
// //              <p>bulbsaur</p>
// //              <p>#1</p>
// //             <ol>
// //                 <ol>poison</ol>
// //                 <ol>grass</ol>
// //              </ol>
// //         </div>
// //         </>
// //     );
// // }






import { useFetch } from "./useFetch";
import { useState, useEffect}from "react";

// interface PokemonInfo{
//     name:string;
//     id:number;
//     image:string;
//     types:string[];
//}

interface PokemonAPIItem {
  name: string;
  url: string;
}

interface PokemonAPIResponse {
  results: PokemonAPIItem[];
}

interface PokemonInfo {
  id: number;
  name: string;
  image: string;
  types: string[];
}

function FetchPokemon(){

    const {data , loading , error} = useFetch<PokemonAPIResponse[]>("https://pokeapi.co/api/v2/pokemon?limit=151");  

    const [list, setList] = useState<PokemonInfo[]>([]);
    const [open, setOpen] = useState(false);
    const [selected , setSelected] = useState<PokemonInfo | null>(null);
    
    useEffect(()=>{
      if(!data) return;

      async function loadDetails(){
        const detailedData:PokemonInfo[] = await Promise.all(
          data.results.map(async(p)=>{
            const res = await fetch(p.url);
            const details = await res.json();


            return {
            id: details.id,
            name: p.name,
            image: details.sprites.front_default,
            types: details.types.map((t: any) => t.type.name),
          };
        })
      );

      setList(detailedData);
    }

    loadDetails();
  }, [data]);
      if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

     function openDialog(item: PokemonInfo){
        setSelected(item);
        setOpen(true);
     }


    return(
        <>
        <div className="headingClass">
           <h1>Kanto Pokemon </h1>
        </div>

        <div className="mainClass">
            {list.map((p) => (
            <div className="Img1" key={p.id} onClick={() => openDialog(p)}
            style={{ cursor: "pointer" }}>
             <img src={p.image} alt={p.name}></img>
             <p>{p.name}</p>
             <p>#{p.id}</p>
             <ol>
                {p.types.map((type)=>(
                    <ol key={type}>{type}</ol>
              ))}
            </ol>
          </div>
        ))}
        </div>


      {/* DIALOG BOX */}
      {open && selected && (
        <div style={overlayStyle} onClick={() => setOpen(false)}>
          <div style={dialogStyle} onClick={(e) => e.stopPropagation()}>
            <h2>{selected.name.toUpperCase()}</h2>

            {/* Show Image */}
            <img
              src={selected.image}
              alt={selected.name}
              style={{ width: "150px", height: "150px" }}
            />

            {/* Types */}
            <h3>Types:</h3>
            <ul>
              {selected.types.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}  
export default FetchPokemon;

const overlayStyle = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const dialogStyle = {
  background: "white",
  padding: 20,
  borderRadius: 12,
  width: 280,
  textAlign: "center" as const,
};
/**  --------------------------------------------- */
// return(
//         <>
//         <div className="headingClass">
//            <h1>Kanto Pokemon </h1>
//         </div>

//         <div className="Img1">
//              <img src="" alt="bukdsaur"></img>
//              <p>bulbsaur</p>
//              <p>#1</p>
//             <ol>
//                 <ol>poison</ol>
//                 <ol>grass</ol>
//              </ol>
//         </div>
//         </>
//     );
// }
