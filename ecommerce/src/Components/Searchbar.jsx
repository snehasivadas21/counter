import {Search, X} from "lucide-react";

function Searchbar ({searchQuery, setSearchQuery}) {
  return (
    <div>
       <Search/>
       <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
       {searchQuery && (
        <button onClick={() => setSearchQuery("")}>
        <X/>
        </button>
       )}
    </div>
  );
};

export default Searchbar