import React from 'react';

const CountBox = ({data}) => {
    // console.log(data);

    const pendingData = data.filter((element) => element.status == "Pending")
    const submittedData = data.filter((element) => element.status == "Submitted")
    const reviewedData = data.filter((element) => element.status == "Reviewed")

    // console.log({pendingData ,submittedData,reviewedData })
    return (
       <div className='container mx-auto mb-4'>
                <div className='grid grid-cols-3 gap-5 my-12'>
                    <div className='rounded-md p-7 text-white h-[250px] bg-gray-600 flex items-center flex-col justify-center'>
                        <h2 className='font-bold text-3xl'>Pending</h2> <p className='font-semibold text-2xl'>{pendingData.length}</p></div>
                    <div className='rounded-md p-7 text-white h-[250px] bg-pink-600 flex items-center flex-col justify-center'>
                        <h2 className='font-bold text-3xl'>Submitted</h2> <p className='font-semibold text-2xl'>{submittedData.length}</p></div>
                    <div className='rounded-md p-7 text-white h-[250px] bg-purple-600 flex items-center flex-col justify-center'>
                        <h2 className='font-bold text-3xl'>Reviewed</h2> <p className='font-semibold text-2xl'>{reviewedData.length}</p></div>

                </div>
            </div>
    );
};

export default CountBox;