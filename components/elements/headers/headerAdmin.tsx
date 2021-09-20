import { 
  DotsVerticalIcon,
  BellIcon,
} from '@heroicons/react/solid';
const headerAdmin = () => {
  return (
    <>
      <div className="flex flex-row flex-none h-8 pr-4 space-x-5">
        <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
          <BellIcon className="w-6 h-6 text-yellow-400" />
        </button>
        <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
          <DotsVerticalIcon className="w-6 h-6 " />
        </button>
        <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
          <DotsVerticalIcon className="w-5 h-5 " />
        </button>
      </div>
    </>
  ); 
}

export default headerAdmin;
