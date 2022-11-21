import { SearchIcon } from '@heroicons/react/outline';

const Search = ({users, searchUser, handleChangeUser}:any) => {
  return (
      <div className='flex full p-0.5 bg-gray-400 rounded-full'>
        <input className='flex-1 p-2 pl-4 rounded-full' type='text' placeholder='Buscar por nombre' value={searchUser} onChange={handleChangeUser}/>
      </div>
  )
}

export default Search;