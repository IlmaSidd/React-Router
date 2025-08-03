import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch("https://api.github.com/users/ilmasidd")
    //     .then(response => response.json() )
    //     .then(data => {
    //         setData(data)
    //     })
    // },[])
  return (
    <div > 
      <div className='flex justify-center bg-gray-700 text-3xl text-white p-6'>Github Followers: {data.followers}
        <img className='mx-auto  ' src={data.avatar_url} alt="Git Profile" width={339}  />
        
        </div> 
    </div>
  )
}
export default Github

export const GithubLoader = async () => {
    const response = await fetch("https://api.github.com/users/ilmasidd")
    return response.json()
}





