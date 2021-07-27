
const PDFViewer = ({ props }) => (
    <div className="bg-black bg-opacity-50 absolute inset-0 flex justify-center items-center">
        <div className="bg-white w-11/12 h-5/6 z-10">
            {/*Titulo*/}
            <div className="grid grid-cols-12 gap-4 grid justify-items-stretch">
                <div className="flex mt-5 ml-4 col-span-11">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#006c84">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <p className="font-semibold text-4xl">Titulo General</p>
                </div>

                <div className="bg-colorbottom1 h-5 w-5 rounded mt-3 mr-4 justify-self-end">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="white">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </div>
            </div>
            <div>

            </div>

        </div>

    </div>
)
export default PDFViewer;