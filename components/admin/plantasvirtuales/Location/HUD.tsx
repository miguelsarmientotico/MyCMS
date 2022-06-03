import { CustomLoadMap } from "components/evaluations/admin/utilities/CustomSpinner";
import { CustomButtonBack } from "components/elements/buttons/CustomButtons";
interface PropsCustomActionMap {
  loadPlants: boolean;
}
export const HUD = ({ loadPlants }: PropsCustomActionMap) => {

  return (
    <>
      <CustomLoadMap load={loadPlants} />
      {loadPlants == false && <div className='absolute text-white top-5 left-3 md:left-16'>
        <div className='flex'>
          <span className='z-1200 '>
            <CustomButtonBack />
            <span className="bg-gray-500 p-1 ml-5 invisible sm:visible text-xs">Presione "Doble Click" dentro del Mapa</span>
          </span>
        </div>
      </div>}

    </>
  );
}
