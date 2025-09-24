import React from 'react';

const Card = ({issue,setData,data}) => {

    const handlaClick =() =>{
        

        const currentData = data.find((elem) => elem.ticketId == issue.ticketId)


        if(currentData.status == "Pending") {
            currentData.status ="Submitted"
        }else if(currentData.status == "Submitted"){
            currentData.status ="Reviewed"
        }



        const restData = data.filter((elem) => elem.ticketId != issue.ticketId)

        // currentData.status = "Dummy"



        setData([currentData, ...restData])
    }
    return (
        <div onClick={handlaClick} className='shadow-md rounded-md cursor-pointer bg-slate-100'>

            <div>
                <img className='h-20 w-20 rounded-full' src={issue.userImg} title={issue.requestedBy} alt={issue.requestedBy} />
                <h2 className='font-semibold text-lg'>{issue.requestedBy}</h2>
            </div>


            <div className='flex justify-between'>
                <h2 className='font-bold text-[26px]'>{issue.subject}</h2>

                <div >
                    <span className={`font-semibold py-1 px-2 shadow rounded mr-2 ${issue.priority == "High" ? "text-red-500 bg-red-100" : issue.
                        priority == "Medium" ? " text-yellow-500 bg-yellow-100" : "text-green-500 bg-green-100"
                        }`}>{issue.priority}</span>
                    <span className={`font-semibold py-1 px-2 shadow rounded mr-2 ${issue.status == "Pending" ? "text-red-500 bg-red-100" : issue.
                        status == "Submitted" ? " text-yellow-500 bg-yellow-100" : "text-green-500 bg-green-100"
                        }`}>{issue.status}</span>
                </div>
            </div>
            <h3 className=' text-[20px]'>{issue.description}</h3>



        </div>
    );
};

export default Card;