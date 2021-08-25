import Image from 'next/image';
import { ChevronDownIcon } from '@heroicons/react/solid';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession } from "next-auth/client"
//NIVEL GENERAL
const level = "6";

export const TopBanner = () => {
  const [session, loading] = useSession();
  const Router = useRouter();
  console.log(Router.route)
  const [levels, setLevels] = useState<any>();
  const reqData = async (token: any) => {
    const res = await axios.get(process.env.apiURL + "/levelEspecific/" + level, {
      headers: {
        'Authorization': "Bearer " + token
      }
    });
    const levelData = await res.data;
    console.log(levelData);
    try {
      setLevels(levelData.data[0].levels)
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    if (session) {
      reqData(session.accessToken);
    }
  }, [level, session, loading]);
  return (

    <div className="flex h-full items-center justify-between w-1/2 mx-3 my-2 ml-8 ">
      <div className="relative h-12 w-44">
        <Image src="/img/logo.png" alt="Logo" layout="fill" objectFit="cover" />
      </div>
      {
        Router.route == "/document" || Router.route == "/video" ?
          (
            <div className="flex h-full items-center justify-end mr-20 tracking-tighter text-blue-900">
              {
                levels && levels.map((elem: any) => {
                  return (
                    <Link href={{
                      pathname: '/especifico',
                      query: { id: elem.id }
                    }}>
                      <button className="block h-full bg-none hover:bg-gray-500 hover:bg-opacity-25 px-6">
                        <div className="flex items-center justify-start">
                          <p className="font-semibold">
                            {elem.name}
                          </p>
                          <ChevronDownIcon className="w-5 " />
                        </div>
                      </button>
                    </Link>
                  )
                })
              }
            </div>
          ) :
          (
            <div className="flex h-full items-center justify-end mr-20 font-semibold tracking-tighter text-white">
              {
                levels && levels.map((elem: any) => {
                  return (
                    <Link href={{
                      pathname: '/especifico',
                      query: { id: elem.id }
                    }}>
                      <button className="block h-full bg-none hover:bg-gray-500 hover:bg-opacity-25 px-6">
                        <div className="flex items-center justify-start">
                          <p>
                            {elem.name}
                          </p>
                          <ChevronDownIcon className="w-5 " />
                        </div>
                      </button>
                    </Link>
                  )
                })
              }
            </div>
          )
      }
    </div>
  )
}
export default TopBanner;