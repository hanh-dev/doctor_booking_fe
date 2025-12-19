import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom';

const RelatedDoctors = ({speciality, docId}) => {

    const {doctors} = useContext(AppContext);

    const [relDoc, setRelDoc] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        if(doctors.length && speciality ){
            const doctorsData =  doctors.filter((doctor) => doctor.speciality === speciality && doctor._id != docId);
            console.log('doctorsData', doctorsData);
            setRelDoc(doctorsData);
        }
    }, [doctors, speciality, docId])
  return (
    <div className='flex flex-col items-center gap-6 my-16 text-gray-900 md:mx-10'>
    {/* Tiêu đề */}
    <h1 className='text-3xl font-medium'>Top Doctors to Book</h1>
    <p className='sm:w-1/2 text-center text-sm text-gray-600'>
        Simply browse through our extensive list of trusted doctors.
    </p>
    {/* Grid danh sách bác sĩ */}
    <div className='w-full grid grid-cols-auto  gap-4 gap-y-6 pt-5 px-3 sm:px-0'>
        {relDoc.slice(0, 5).map((doctor, index) => (
        <div onClick={()=> {navigate(`/appointment/${doctor._id}`); scrollTo(0, 0)}} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer transform hover:translate-y-[-10px] transition-all duration-500 shadow-md' key={index}>
            <img 
            className='w-full h-65 object-cover bg-blue-50' 
            src={doctor.image} 
            alt={`Doctor ${doctor.name}`} 
            />
            <div className='p-4'>
            <div className='flex doctors-center gap-2 text-sm text-green-500'>
                <span className='w-2 h-2 bg-green-500 rounded-full'></span>
                <p className='-mt-2'>Available</p>
            </div>
            <p className='text-gray-900 text-lg font-medium'>{doctor.name}</p>
            <p className='text-gray-600 text-sm'>{doctor.speciality}</p>
            </div>
        </div>
        ))}
    </div>

    {/* Nút More */}
    {/* take note */}
    <button onClick={() => {navigate(`/doctors`); scrollTo(0, 0)}} className='mt-8 px-6 py-2 rounded-full bg-blue-500 text-white text-sm hover:bg-blue-600 transition-all duration-300'>
        More
    </button>
    </div>
  )
}

export default RelatedDoctors
