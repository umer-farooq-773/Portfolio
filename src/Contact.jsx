import React from 'react'
import Nav from './Nav'

function Contact() {
  return (
    <>
    <Nav />
        <div className='bg-gray-900 w-auto h-screen' >
            <div className='flex justify-center items-center' data-aos="fade-up" data-aos-once="true"><br /><br /><br /> 
            <div className="w-[50%] h-auto bg-gray-800 shadow-lg xl:mt-20 rounded-lg p-6">
  <form action="">
    <input 
      type="text" 
      placeholder="Full Name" 
      className="border border-fuchsia-700 shadow-md shadow-fuchsia-300 w-full rounded-lg h-12 mt-4 mb-4 px-4 text-lg"
    /><br />

    <input 
      type="email" 
      placeholder="Email" 
      className="border border-fuchsia-700 shadow-md shadow-fuchsia-300 w-full rounded-lg h-12 mt-4 mb-4 px-4 text-lg"
    /><br />

    <textarea 
      name="text" 
      id="" 
      cols="30" 
      rows="6" 
      placeholder="Message"
      className="border border-fuchsia-700 shadow-md shadow-fuchsia-300 w-full rounded-lg mt-4 mb-4 px-4 py-2 text-lg"
    ></textarea><br />

    <input 
      type="button" 
      value="Send" 
      className="w-full bg-fuchsia-700 text-white font-bold py-3 px-4 rounded-lg mt-4 hover:bg-fuchsia-800 transition-all"
    />
  </form>
</div>

            </div>
        </div>
    </>
  )
}

export default Contact