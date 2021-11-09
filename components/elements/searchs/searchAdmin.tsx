import { SearchIcon } from '@heroicons/react/outline';
const searchAdmin = ()=>{
  return (
      <div className="flex justify-center flex-grow">
        {/**Search*/}
        <div className="flex items-center w-2/6 h-8 bg-gray-200 rounded-3xl">
          <SearchIcon className="h-5 px-4 text-gray-400" />
          <input
            className="flex-grow h-full text-xs bg-gray-200 rounded-l-none rounded-r-3xl focus:outline-none"
            type="text"
            placeholder="Search"
          />
        </div>
      </div> 
  );
}
export default searchAdmin;
