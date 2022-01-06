
const OptionQuestion = ({ option, setOption, stateOption, setStateOption, index, correct, setCorrect }: any) => {
  return (
    <div className="flex flex-row">
      <div className="grid place-content-center px-3">
        <input type="radio" name="resp" id={"option"+index} value={index} className="appearance-none" onChange={(e)=>{setCorrect(e.target.value)}} />
        <label htmlFor={"option"+index} className="rounded-full bg-gray-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="white">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </label>
      </div>
      <div className="w-full">
        <div className="absolute text-xs transform -translate-y-2 text-gray-500 bg-white ml-3 z-10">
          Opcion de Respuesta
        </div>
        <input type="text" className="rounded-md border border-gray-300 p-2 outline-none w-full focus:shadow-md transition ease-in duration-500"
        value={option}
        onChange={(e)=>{setOption(e.target.value)}} />
      </div>
    </div>
  )
}

export default OptionQuestion
