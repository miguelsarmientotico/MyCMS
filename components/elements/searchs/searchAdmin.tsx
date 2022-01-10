import { SearchIcon } from '@heroicons/react/outline';
const searchAdmin = ()=>{
  return (
      <div className="flex justify-center flex-grow invisible">
        {/**Search*/}
        <div className="flex items-center w-3/6 h-8 bg-black bg-opacity-5 rounded-3xl">
          <SearchIcon className="h-5 px-4 text-400" />
          <input
            className="flex-grow h-full text-xs bg-black rounded-l-none bg-opacity-0 rounded-r-3xl focus:outline-none"
            type="text"
            placeholder="Buscar"
          />
        </div>
      </div> 
  );
}
export default searchAdmin;
