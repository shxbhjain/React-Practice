import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
  {
    img: 'https://images.unsplash.com/photo-1539070061595-47300703661d?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: '',
    color:'red',
    tag: 'Satisfied'
  },
  {
    img: 'https://images.unsplash.com/photo-1685760259914-ee8d2c92d2e0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: '',
    color:'blue',
    tag: 'Underserved'
  },
  {
    img: 'https://images.unsplash.com/photo-1613721880945-1a80b1bd2b8a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: '',
    color:'lightgreen',
    tag: 'Underbanked'
  },
  // {
  //   img: 'https://plus.unsplash.com/premium_photo-1661590863910-69abf33b8f3f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //   intro: '',
  //   color:'pink',
  //   tag: 'Underbanked'
  // }
];
  return (
    <div>
      <div>
        <Section1 users={users} />
        <Section2 />
      </div>
    </div>
  )
}

export default App
