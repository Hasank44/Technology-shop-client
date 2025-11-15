import React, { useState, createContext } from 'react'

export const Search = createContext();
const SearchProvider = ({children}) => {
  const data = [
    { id: 1, name: "React" },
    { id: 2, name: "TailwindCSS" },
    { id: 3, name: "Node.js" },
    { id: 4, name: "Express.js" },
    { id: 5, name: "MongoDB" },
    { id: 6, name: "Next.js" },
    { id: 7, name: "TypeScript" },
  ];
    const [searchResult, setSearchResult] = useState(data);

    const values = {
        data,
        searchResult,
        setSearchResult
    }
    return (
        <Search.Provider value={values}>
            {children}
        </Search.Provider>
    );
};
export default SearchProvider;