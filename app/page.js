"use client"
import { React, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Style from "@/css/home.module.css"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function Example() {
  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
    >
      // ...
    </Carousel>
  )
}

const page = () => {

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');

  const [formdata, setFormdata] = useState({
    name: '',
    email: '',
    message: '',
    phone: '',
    service: '',
  })


  const handleSubmitt = async (e) => {
    e.preventDefault();
    let toastId = null;
    console.log(formdata);
    try {
      toastId = toast.loading('Submitting...', {
        position: "top-right",
        autoClose: false,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(formdata),
      })
      console.log(response);
      if (response.ok) {
        toast.update(toastId, {
          render: 'Information Submitted successfully',
          type: 'success', // Use lowercase 'success' for react-toastify
          isLoading: false,
          autoClose: 3000,
        });
        setFormdata({
          name: '',
          surname: '',
          email: '',
          message: '',
          phone: '',
          service: '',
        })
      } else {
        throw new Error('Network response was not ok.');
      }
    } catch (error) {
      console.log(error);
    }
  };

  const carousel = [
    {
      img: '/water.jpg',
      title: 'Godrej Agrovet',
    },
    
    {
      img: '/samosa.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/chilli.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/gap.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/lights.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/jsaon.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/ladoo.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/mixer.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/marry.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/noodles.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/tiles.jpg',
      title: 'Godrej Agrovet',
    },
    {
      img: '/parcel.jpg',
      title: 'Godrej Agrovet',
    },
  ]



  return (
    <div className={`bg-[#021F3F]`}>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className={`${Style.backgroundPicR}`}>
        <div className="relative p-14">
          {/* left */}
          <div className="flex justify-start " >
            <div className="">
              <img src="/plate.png" alt="" />
            </div>
            <div className="pl-5 flex flex-col items-start justify-between w-full">

              <div className="flex gap-4">
                <img src="/ps.png" alt="" className='w-16' />
                <img src="/adobe.png" alt="" className='w-16' />
              </div>

              <div className=" w-[600px]  text-white text-lg">
                <p>As a graphic designer, I specialize in turning concepts and ideas into eye-catching graphics. With a sharp eye for detail and a love of creativity, I seek to create unique and striking graphics that capture audiences and successfully deliver concepts. Whether it's branding, graphics, or digital media, I strive to bring innovation and visual perfection to every project I work on.
                </p>
              </div>
              <div className="flex items-end justify-between  w-full">
                <img src="/rojim.png" alt="" className='' />
                <div className="flex flex-col items-end  gap-[70px] justify-between">
                  <div className="">
                    <h2 className='text-[36px] text-white p-4 cursor-pointer relative inline-flex h-fit w-fit rounded-full border border-blue-100/20 bg-blue-200/10 outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-md after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2'>Download CV</h2>
                  </div>
                  <h2 className='text-[100px] font-black text-white  leading-[72px]'>ROJIM MANER</h2>
                </div>
              </div>
            </div>

          </div>

          {/* right */}
          <div className="absolute right-14 top-14">
            <img src="/design1.png" alt="" className='' />
          </div>
          <div className="absolute top-[410px] left-[630px]">
            <img src="/Vector.png" alt="" />
          </div>

        </div>
      </div>
      <div className={`${Style.backgroundPic} `}>
        <div className="container px-5 py-4 mx-auto mb-10 ">
          <div className=" px-4 flex flex-col ">

            <h2 className='text-xl font-bold pt-6 pb-4 text-center mb-2 text-white'>A Showcase of My Recent Works</h2>
            <Carousel
              opts={{
                align: "start",
              }}
              className="w-full"
              plugins={[
                Autoplay({
                  delay: 2000,
                }),
              ]}
            >
              <CarouselContent>
                {carousel.map((items, index) => (
                  <CarouselItem key={index} className=" flex items-center md:basis-1/3 lg:basis-1/4">
                    <div className="p-1  rounded-lg">
                      {/* <div className='text-end'>
                    <BiCart className='m-1 inline' />
                    <FaInstagram className='m-1 inline' />
                  </div> */}
                      <h2 className='text-center text-lg mx-auto p-2 text-white'>{items.title}</h2>
                      <img src={items.img} className=" mx-auto rounded-md w-full h-full" />

                      {/* <h2 className='text-center mx-auto'>{items.price}</h2> */}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

            </Carousel>

          </div>
        </div>
        <form onSubmit={handleSubmitt} className={`${Style.skewr} text-xl w-full  text-white rounded-md px-16 py-5`}>
          <div className={`grid grid-cols-3  gap-4   p-2`}>
            <div className={`w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2`}>
              <input type="text" name='name' onChange={(e) => setFormdata({ ...formdata, name: e.target.value })} placeholder='Name' className={`w-full bg-transparent p-2`} />
            </div>
            <div className={`w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2`}>
              <input type="email" name='email' onChange={(e) => setFormdata({ ...formdata, email: e.target.value })} placeholder='Email' className={`w-full bg-transparent p-2`} />
            </div>
            <div className={`w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2`}>
              <input type="tel" name='phone' onChange={(e) => setFormdata({ ...formdata, phone: e.target.value })} placeholder='Tel No.' className={`w-full bg-transparent p-2`} />
            </div>
            <div className="col-span-3 w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2">
              <select className={`bg-transparent w-full p-2`} defaultValue={'nothing'} onChange={(e) => setFormdata({ ...formdata, service: e.target.value })} name='service'>
                <option value="nothing" className='bg-[#021F3F]' disabled >Choose Service</option>
                <option value="Graphic Design" className='bg-[#021F3F]'>Graphic Design</option>
                <option value="Motion Graphics" className='bg-[#021F3F]'>Motion Graphics</option>
                <option value="Video Editing" className='bg-[#021F3F]'>Video Editing</option>
                <option value="Illustrations" className='bg-[#021F3F]'>Illustrations</option>
                <option value="3D Models" className='bg-[#021F3F]'>3D Models</option>
              </select>
            </div>
            <div className="col-span-3 row-start-3 w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2">
              <textarea rows="2" name='message' onChange={(e) => setFormdata({ ...formdata, message: e.target.value })} placeholder='Message' className={`bg-transparent w-full r p-2 `}></textarea>
            </div>
            <div className="mt-10 ">
              <button className={`${Style.radBorder} text-lg  p-4 cursor-pointer relative inline-flex h-fit w-fit rounded-full border border-blue-100/20 bg-blue-200/10 outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-md after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2`} type='submit'>Enquire Now</button>
            </div>
          </div>
        </form>

      </div>
    </div>
  )
}

export default page
