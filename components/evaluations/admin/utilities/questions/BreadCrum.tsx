import { BreadcrumbStructure } from "../../../../../types/UsefullTypes"
import { useRouter } from "next/router"
import { BREADCRUMB_TYPE_LEVEL } from "types/Constantes";

function BreadCrum({ current, breadCrum }: any) {
  const router = useRouter();
  const navigationClick = (item: any) => {
    let props = {}
    console.log(breadCrum);
    if (item.type_data == BREADCRUMB_TYPE_LEVEL) {
      props = {
        pathname: '/evaluacion/admin/QuestionManager',
        query: { level: item.id }
      }
    }
    else {
      props = {
        pathname: '/evaluacion/admin/QuestionManager',
        query: { file: item.id }
      };
    }
    router.push(props)
  }
  return (
    <div className="my-3  flex flex-wrap items-center text-sm">
      {
        breadCrum?.map((slice: BreadcrumbStructure, index: any) => {
          return (<>
            <button className="flex items-center" onClick={() => navigationClick(slice)}>
              <span className="flex-initial pb-1 px-1 hover:bg-gray-200 rounded-md">{slice.name}</span>

           
            </button>
               {(index + 1) != breadCrum.length && <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mb-0.5 flex-initial" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
             </svg>}
            </>
          )
        })
      }

    </div>
  )
}

export default BreadCrum
