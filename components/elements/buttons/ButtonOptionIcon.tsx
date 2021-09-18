import {DotsHorizontalIcon} from '@heroicons/react/solid'

const ButtonOptionIcon = () => {
  return (
    <button className="absolute invisible w-6 h-6 bg-gray-200 rounded-xl group-hover:visible right-4 hover:border-gray-600">
      <DotsHorizontalIcon className="w-6 mx-auto my-auto text-gray-500 " />
    </button>
  )
}
export default ButtonOptionIcon;


//const ButtonOptionIcon = () => {
  //return (

    //<Popover >
  
      //<Popover.Button className="absolute invisible w-6 h-6 bg-gray-200 rounded-xl group-hover:visible right-4 hover:border-gray-600">
        //<DotsHorizontalIcon className="w-6 mx-auto my-auto text-gray-500 " />
      //</Popover.Button>
      //<Popover.Panel className="absolute z-10">
        //<div className="grid grid-cols-1">
          //<a href="/analytics">Analytics</a>
          //<a href="/engagement">Engagement</a>
          //<a href="/security">Security</a>
          //<a href="/integrations">Integrations</a>
        //</div>
      //</Popover.Panel>
    //</Popover>
  //)
//}
