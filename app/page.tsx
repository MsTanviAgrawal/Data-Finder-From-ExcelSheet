
"use client";

import { useState } from 'react';

export default function ExcelFetcher() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formatDate = (val: any) => {
    if (typeof val === 'number' && val > 40000) {
      const date = new Date((val - 25569) * 86400 * 1000);
      return date.toLocaleDateString();
    }

    if (typeof val === 'number' && val <= 1 && val > 0) {
      return `${(val * 100).toFixed(0)}%`;
    }
    return val;
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch('/api/fetch-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: query }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong");
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px', color: 'black', fontSize: '2rem', textDecoration: 'underline' }}>Project Data Finder</h1>
      
      <form onSubmit={handleSearch} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Enter Assigned to user name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ 
            padding: '10px', 
            marginRight: '10px', 
            color: 'black', 
            border: '2px solid #333', 
            borderRadius: '8px',
            width: '350px'
          }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            cursor: 'pointer', 
            background: 'pink', 
            borderRadius: '8px',
            border: '1px solid #ffb6c1',
            fontWeight: 'bold'
          }}
        >
          {loading ? "Searching..." : "User Details"}
        </button>
      </form>

      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>❌ {error}</p>}

      {result && (
        <div style={{ marginTop: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderRadius: '8px', overflow: 'hidden' }}>
          <div style={{ background: '#2c3e50', color: 'white', padding: '10px 15px' }}>
            <h3 style={{ margin: 0 }}>Task Details Found</h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
              <thead>
                <tr style={{ background: '#f8f9fa' }}>

                  {Object.keys(result).map((key) => (
                    <th key={key} style={{ border: '1px solid #dee2e6', padding: '12px', textAlign: 'left', color: '#444' }}>
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  
                  {Object.values(result).map((val: any, index) => (
                    <td key={index} style={{ border: '1px solid #dee2e6', padding: '12px', color: '#333' }}>
                      {formatDate(val)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}


// "use client";

// import { useState } from 'react';

// export default function ExcelFetcher() {
//   const [query, setQuery] = useState("");
//   const [result, setResult] = useState<any>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSearch = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setResult(null);

//     try {
//       const response = await fetch('/api/fetch-data', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username: query }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Something went wrong");
//       }

//       setResult(data);
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
//       <h1 style={{marginBottom: '20px'}} >Excel Data Fetcher</h1>
      
//       <form onSubmit={handleSearch} style={{ marginBottom: '2rem' }}>
//         <input
//           type="text"
//           placeholder="Enter username..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           style={{ padding: '8px', marginRight: '10px', color: 'black', border: '2px solid black',borderRadius: '10px'  }}
//         />
//         <button 
//           type="submit" 
//           disabled={loading}
//           style={{ padding: '8px 16px', cursor: 'pointer', background: 'pink', borderRadius: '10px'  }}
//         >
//           {loading ? "Searching..." : "Submit"}
//         </button>
//       </form>

//       {error && <p style={{ color: 'red' }}>{error}</p>}

//       {result && (
//         <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '1rem' }}>
//           <h3>User Details Found:</h3>
//           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//             <thead>
//               <tr style={{ background: '#f4f4f4', color: 'black' }}>
//                 {Object.keys(result).map((key) => (
//                   <th key={key} style={{ border: '1px solid #ddd', padding: '8px' }}>{key}</th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 {Object.values(result).map((val: any, index) => (
//                   <td key={index} style={{ border: '1px solid #ddd', padding: '8px' }}>{val}</td>
//                 ))}
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       )}
//     </main>
//   );
// }

