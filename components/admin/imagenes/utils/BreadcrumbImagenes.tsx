import { useRouter } from "next/router";
import { ChevronRightIcon } from '@heroicons/react/solid';

export interface BreadCrumbImagenes {
  id: number;
  name: string;
  type_data: number; // File o Nivel
}
interface PropsBread {
  breadcrumb: BreadCrumbImagenes[];
}
const LEVEL = 1;

export const BreadcrumbImagenes = ({ breadcrumb }: PropsBread) => {
  const router = useRouter();
  const redirect = (step: BreadCrumbImagenes) => {
    if (step.type_data == LEVEL) {
      router.push({
        pathname: '/admin/imagenes',
        query: { id: step.id }
      })
    }
  }
  return <div className="flex flex-row items-center space-x-1">
    {
      breadcrumb.map((enlace, index) => {
        return (
          <div key={index} className="flex flex-row items-center space-x-1 mt-2 ">
            {
              index !== 0 ?
                <span
                  className="text-xs dark:text-white"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </span>
                :
                null
            }
            <span
              className="text-xs cursor-pointer dark:text-white"
              onClick={() => redirect(enlace)}
            >
              {enlace.name}
            </span>
          </div>
        );
      })
    }
  </div>
}
