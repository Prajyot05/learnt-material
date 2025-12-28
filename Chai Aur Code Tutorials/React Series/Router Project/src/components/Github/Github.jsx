import React, { useEffect, useState } from 'react'

function Github() {
    const [data, setData] = useState([])
    useEffect(() => {
      fetch('https://api.github.com/users/prajyot05')
      .then(response => response.json())
      .then(data => {
        setData(data)
      })
    }, [])
    
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl flex flex-col items-center gap-5 justify-center'>Github Followers: {data.followers}
    <img src={data.avatar_url} alt='Git Picture' width={200} className='rounded-xl' />
    </div>
  )
}

export default Github