import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
const {userid} = useParams()
  return (
    <div className='flex justify-center bg-green-300 text-4xl text-red-500 p-4 m-7'>
      User: {userid}
    </div>
  )
}

export default User
