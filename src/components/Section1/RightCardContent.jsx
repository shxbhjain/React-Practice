import React from 'react'

const RightCardContent = (props) => {
    return (
        <div>
            <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
                <h2 className=' text-shadow-2xs text-xl font-bold bg-white rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
                <div>
                    <p className='text-xl leading-relaxed font-bold text-white mb-14'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptate inventore a error maxime, officia hic.</p>
                    <div  className='flex justify-between'>
                        <button style={{backgroundColor: props.color}} className= 'text-white font-medium px-8 py-2 rounded-full text-lg'>{props.tag}</button>
                        <button style={{backgroundColor: props.color}} className=' text-white font-medium px-4 py-2 rounded-full text-lg'><i className="ri-arrow-right-line"></i></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
