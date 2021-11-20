import Image from 'next/image';
import { 
  FolderIcon,
} from '@heroicons/react/solid';

interface LayoutProps{
  children: React.ReactNode
}
const LogoMain = () => {
  return (
    <div className="relative flex-none w-full bg-gray-500 h-14">
      <Image src="/favicon.ico" alt="icon" layout="fill" objectFit="cover" />
    </div>
  );
};

const ButtonMain = () => {
  return (
    <button className="flex items-center justify-center w-full h-12 bg-black border-2 border-black rounded-md">
      <FolderIcon className="w-full text-gray-500" />
    </button>
  );
};

const StateMain = () => {
  return (
    <div className="flex-none w-full h-16 bg-gray-400">
    </div>
  );
};

const MainMenu:React.FunctionComponent<LayoutProps> = ({children}) => {
  return (
    <div className="relative">
      jflkadsjf;
      <div className="flex flex-row max-h-screen min-w-full min-h-screen bg-blue-300 opacity-80">
        {/**Primera Columna
          * Aplicacion
          */}
        <div className="flex flex-col flex-none w-16 min-h-full bg-gray-800">
          {/**Logo de la Aplicacion*/}
          <div className="flex-none w-full bg-gray-500 h-14">
            <LogoMain />
          </div>
          {/**Secciones de la Aplicacion*/}
          <nav className="flex-grow w-full px-2 py-1 space-y-2">
            <ButtonMain />
            <ButtonMain />
          </nav>
          {/**Estado de la Aplicacion*/}
          <div className="flex-none w-full h-16 bg-gray-400">
            <StateMain />
          </div>
        </div>
        <>
          {children}
        </>
      </div>
    </div>
  );
}

export default MainMenu;
