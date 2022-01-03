import { useRouter } from "next/router";

const RowItemNavigationLevel = ({ level }: any) => {
  const router = useRouter();
  return (
    <div className="hover:bg-hover-skyblue cursor-pointer" onClick={() => {
      router.push({
        pathname: '/admin/evaluations/QuestionManager',
        query: { level: level.id }
      });
    }}>
      <div className="flex">
        <div className="px-6 py-3 text-left text-xs font-medium text-black">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div className="px-6 py-3 flex flex-col text-left">
          <div className="font-semibold">
            {
              level.name
            }
          </div>
          <div className="font-medium text-gray-400">
            {
              level.description
            }
          </div>

        </div>
      </div>
    </div>
  )
}

export default RowItemNavigationLevel

