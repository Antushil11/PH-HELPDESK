import React from 'react';

const Toggle_Btn = ({toggleStatus,setToggleStatus}) => {

    const btns = ["All","Pending", "Submitted","Reviewed"];
    return (
        <div className='container mx-auto mb-6'>
            <div className='text-right'>
                {
                    btns.map((btn,ind ) => {
                        return <button key={ind} onClick={() => setToggleStatus(btn)}
                    className={`${ind == 0 && "rounded-l-md"} ${ind == btns.length -1 && "rounded-r-md"} toggle-btn  ${toggleStatus == btn && "!bg-purple-500 !text-white"}`}>{btn}</button>
                    })
                }
                
            </div>
        </div>
    );
};

export default Toggle_Btn;