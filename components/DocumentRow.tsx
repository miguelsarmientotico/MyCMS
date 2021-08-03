import axios from "axios";
import { useEffect, useState } from "react";
const url = "http://relengapiv1.relengcorp.com/api";

export const DocumentRow = ({ unitFileDataID, setModal, fileInfo }) => {
    const [infoFileData, setInfoFileData] = useState([]);
    useEffect(() => {
        axios.get(url + '/fileEspecific/' + unitFileDataID).then((res) => {
            setInfoFileData(res.data.data[0])
        })
    }, [unitFileDataID])

    return (
        <div>
            <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                <p className="px-3 text-base font-semibold text-green-500">Manual Interactivo</p>
                <p className="px-3 font-sans text-3xl font-bold text-green-600">title </p>
            </div>
            <div className="flex-1 h-0 overflow-y-auto ">
                <div className="flex flex-wrap justify-start flex-1 px-4 pt-4 border border-gray-200 rounded-lg shadow-xl">
                    {
                        infoFileData.files.map((file) => {
                            if (file.documentType == 2) {
                                return (
                                    <button className="transform hover:scale-110 duration-500"
                                        onClick={() => {
                                            setOpenModal(true);
                                            setMyFile(file);
                                        }}>
                                        <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl shadow-inner bg-colorbottom1 w-44 h-60">
                                            <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                                                <Image src="/foto.jpg" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />
                                            </div>
                                            <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                                                <div className="flex items-center justify-center h-1/5 ">
                                                    <p className="text-base font-semibold text-center text-white">
                                                        {file.tag}
                                                    </p>
                                                </div>
                                                <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                                                    <p className="items-center text-xs text-center text-white align-middle">
                                                        {file.tag}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                )
                            }

                        })
                    }
                </div>
            </div>
        </div>

    )
}

export default DocumentRow;