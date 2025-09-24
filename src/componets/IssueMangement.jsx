import React, { use, useState } from 'react';
import Toggle_Btn from './Toggle_Btn';
import CountBox from './CountBox';
import Cards from './Card';

const IssueMangement = ({ fetchPromise }) => {
    const [toggleStatus, setToggleStatus] = useState("All")
    const initialData = use(fetchPromise)

    const [data, setData] = useState(initialData)

   
    
    const filterData = toggleStatus=="All"?data : data.filter((element) => element.status == toggleStatus)
    //   console.log(toggleStatus,data)

    console.log(filterData)


    return (
        <div>

          


            <CountBox data={data}></CountBox>


            <Toggle_Btn 
            toggleStatus={toggleStatus} 
            setToggleStatus={setToggleStatus}></Toggle_Btn>


            <div className='container mx-auto mb-4'>
                <div className='grid grid-cols-3 gap-3 mb-6'>
                    {
                        filterData.map((issue,ind) => {
                            

                            return(
                                <Cards key={ind} issue={issue} setData={setData} data={data}></Cards>
                            )
                        
                        })
                    }


                </div>
            </div>



        </div>
    );
};

export default IssueMangement;