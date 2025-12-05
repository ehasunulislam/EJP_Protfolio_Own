import React from 'react'
import { Link } from 'react-router-dom'

const CardDesign = ({image, heading, Project, processor, link}) => {
  return (
    <div className="card w-81 shadow-lg rounded-lg project-card">
        <figure>
            <img
                src={image}
                alt={Project} 
                className='w-full h-[280px] object-cover object-top'
            />
        </figure>

        <div className="card-body bg-white/5 backdrop-blur-md rounded-b-[10px] h-[150px] border border-gray-500">
            <h2 className="card-title text-[0.9rem] lg:text-[1.2rem]"><span>Project name:</span> <span className='text-amber-500'>{heading}</span></h2>

            <p>procedure with: {processor}</p>

            <div className="card-actions flex justify-between items-center">
                 <div className="badge bg-white/15 backdrop-blur-2xl rounded-ful py-3">{Project}</div>

                <a href={link} target='_blank' className="live-link">
                    <span className="font text-[1rem]">Live</span>
                    <div class="liquid"></div>
                </a>
            </div>
        </div>
    </div>
  )
}

export default CardDesign