import React from 'react'
import CardDesignHover from '../CardDesignHover'
import  { ReactRouter }   from '../../assets/assets'

const ReactRouters = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-3'>
      {
        ReactRouter.map((item) => {
          return (
            <CardDesignHover
              key={item.id} 
              image={item.image} 
              heading={item.heading}
              Project={item.Project}
              processor={item.processor}
              link={item.link}
           />
          )
        })
      }
    </div>
  )
}
export default ReactRouters