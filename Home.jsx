import React from 'react'
import Blogs from '../components/Blogs'
import Pagination from '../components/Pagination'
import Header from '../components/Header'

const Home = () => {
  return (
    <div className='w-full  '>
        <Header />
        <div className='ml-96 justify-center items-center'>
            <Blogs />
            <Pagination />
        </div>
    </div>
  )
}

export default Home