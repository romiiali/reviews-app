import { useState } from 'react';
import data from './data';
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from 'react-icons/fa';

export const Card = () => {
  const [counter, setCounter] = useState(0);
  const { name, job, image, text } = data[counter];

  const checkCounter = (num) => num >= 0 && num < data.length;

  const reset = () => setCounter(0);

  const nextItem = () => {
    if (checkCounter(counter + 1)) {
      setCounter(counter + 1);
    } else {
      reset();
    }
  };

  const prevItem = () => {
    if (checkCounter(counter - 1)) {
      setCounter(counter - 1);
    } else {
      setCounter(data.length - 1);
    }
  };

  const randomItem = () => {
    const randomIndex = Math.floor(Math.random() * data.length);
    setCounter(randomIndex);
  };

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
      <div className='place-items-center p-4 text-center flex flex-col w-[600px] min-h-[400px] bg-white hover:shadow-2xl transition-all delay-100 max-md:m-6 rounded-xl'>
        <div className='relative flex justify-center items-center mb-2.5 min-w-[400px]'>
          <div className='bg-blue-500 rounded-full w-[140px] h-[140px] absolute left-34'></div>
          <img 
            src={image} 
            className='rounded-full w-[140px] h-[130px] object-cover z-10' 
            alt={name}
          />
          <div className='rounded-full bg-blue-500 z-20 absolute top-1 left-[8.5rem] w-8 h-8'>
            <FaQuoteRight className='w-4 h-4 absolute top-2 left-1.5 text-white'/>
          </div>
        </div>

        <div className='py-3'>
          <h1 className='text-3xl font-normal'>{name}</h1>
          <h2 className='text-blue-600 text-xl'>Occupation: {job}</h2>
        </div>

        <p className='text-gray-600 font-normal px-4'>{text}</p>

        <div className='flex flex-col p-3 mt-2 place-items-center'>
          <div className='flex flex-row text-blue-500 w-full justify-evenly mb-5 text-xl'>
            <FaChevronLeft 
              className='hover:cursor-pointer hover:text-blue-300 transition-all duration-100'
              onClick={prevItem}
            />
            <FaChevronRight 
              className='hover:cursor-pointer hover:text-blue-300 transition-all duration-100'
              onClick={nextItem}
            />
          </div>

          <button 
            className='text-blue-400 bg-gray-200 py-1.5 px-3 rounded-xl hover:cursor-pointer hover:shadow-lg transition-all duration-100'
            onClick={randomItem}
          >
            Surprise Me
          </button>
        </div>
      </div>
    </div>
  );
};

