import axios from "axios";
import { useGetCustomSession } from "hooks/useCustomSession";
import { useEffect, useState } from "react";

type BreadCrum = {
  id: number,
  name: string
}

function BreadCrum({ tipo, id, current, handleSetLevel }: any) {
  const session= useGetCustomSession();
  const [breadCrum, setBreadCrum] = useState<BreadCrum[]>([]);
  const requestBreadCrum = async (token: any) => {
    const res = await axios.get(process.env.apiURL + "/levelAndFile/breadcrumb/" + id, {
      headers: {
        'Authorization': "Bearer " + token
      },
      params: {
        tipo: tipo
      }
    });
    const payloadBreadCrum = await res.data;
    try {
      setBreadCrum(payloadBreadCrum.data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (session) {
      requestBreadCrum(session.accessToken)
    }
  }, [session, id])


  return (
    <div className="m-5 flex flex-wrap items-center">
      {
        breadCrum?.map((slice: BreadCrum) => {
          return (
            <button className="flex items-center" onClick={()=>{
              handleSetLevel(slice.id)
            }}>
              <span className="flex-initial pb-1 px-2 hover:bg-gray-200 rounded-md">{slice.name}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-initial" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )
        })
      }
      <span className="flex-initial pb-1 font-bold px-2">{current}</span>
    </div>
  )
}

export default BreadCrum
