import React from 'react'
import RightCardContent from './RightCardContent.jsx'

export const RightCard = (props) => {
    return (

        <div className='h-full shrink-0 overflow-hidden relative w-80 bg-red-800 rounded-4xl'>
            <img className='h-full w-full object-cover' src={props.img} alt="" />
            <RightCardContent color={props.color} id={props.id} tag={props.tag}/>
        </div>
    )
}

