import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Blogs from '../components/Blogs';
import Pagination from '../components/Pagination';
import Header from '../components/Header';


const CategoryPage = () => {
    const location = useLocation();
    const navigation = useNavigate();
    const category = location.pathname.split('/').at(-1);
    
    return (
        <div className='justify-center items-center mb-20 ml-96'>
            <Header />
            <div className='justify-center '>
                <div className='mt-20 '>
                    <button
                    className='font-bold text-xl justify-center items-center '
                    onClick={() => navigation(-1)}>Back</button>
                </div>
                <h2 className='font-bold text-xl'>
                    Blogs On <span>{category}</span>
                </h2>
            </div>
            <Blogs />
            <Pagination />
        </div>
    )
}

export default CategoryPage