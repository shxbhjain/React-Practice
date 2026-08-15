import 'remixicon/fonts/remixicon.css'
import React from 'react'
import { RightCard } from './RightCard.jsx'

const RightContent = (props) => {
  return (
    <div id="right" className='h-full p-4 rounded-4xl overflow-x-auto shrink-0 w-2/3 flex flex-nowrap gap-5'>
      {props.users.map(function (elem,idx) {
        return <RightCard color={elem.color} key={idx} id={idx} img={elem.img} tag={elem.tag} />
      })}
    </div>
  )
}

export default RightContent
