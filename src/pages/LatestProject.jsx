import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Title from '../components/Title'
import LatestProductDesign from '../components/Cards-Design/LatestProductDesign'
import useAxiosSecure from '../components/Hooks/useAxiosSecure'


const LatestProject = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    axiosSecure.get("/fullStack-Prohori")
    .then(res => {
      setData(res.data);
      setLoading(false);
    })
  }, [axiosSecure]);

  if(loading) {
    return (
      <div className='flex justify-center items-center'>
        <span className="loading loading-spinner text-primary"></span>
      </div>
    )
  }


  return (
    <div>
      <Navbar />
        <section className="main-section w-10/12 mx-auto py-10">
            <Title text1={"Latest project"} text2={"Latest Project"} />

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
              {
                data.map((item) => {
                  return(
                    <LatestProductDesign  
                      key={item._id}
                      image={item.image}
                      name={item.name}
                      subTitle={item.subTitle}
                      live={item.live}
                      client={item.client}
                      server={item.server}
                      bio={item.bio}
                    />
                  )
                })
              }
            </div>
        </section>
      <Footer />
    </div>
  )
}

export default LatestProject
