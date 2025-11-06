import React from 'react'

export const Loading = () => {
    return (
        <div>
            <div className="flex flex-col  text-xl font-semibold justify-center items-center h-screen">
                <div className=" animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid text-3xl font-semibold text-gray-600 ">
                    <p className='mt-4'>
                        Loading...</p>
                </div>
            </div>
        </div>
    )
}
export default Loading
