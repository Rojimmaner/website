"use client"
import { React, useState, useRef, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Style from "@/css/home.module.css"
import Autoplay from "embla-carousel-autoplay"
import { gsap } from 'gsap';
import { TextPlugin, ScrollTrigger } from 'gsap/all';
import { SplitText } from 'gsap';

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

    </Carousel>
  )
}

const Page = () => {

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

  gsap.registerPlugin(TextPlugin, ScrollTrigger);

  useEffect(() => {

    let booost = gsap.timeline({
      scrollTrigger: {
        smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
        effects: true, // looks for data-speed and data-lag attributes on elements
        smoothTouch: 0.1,
        trigger: ".dost",
        start: "top 90%",
        end: "bottom top",
        toggleActions: "restart none none none",
        opacity: 0,
      },
    });

    booost.to(".booox", {
      duration: 5,
      text: {
        value: "As a graphic designer, I specialize in turning concepts and ideas into eye-catching graphics. With a sharp eye for detail and a love of creativity, I seek to create unique and striking graphics that capture audiences and successfully deliver concepts. Whether it's branding, graphics, or digital media, I strive to bring innovation and visual perfection to every project I work on.",

        newClass: "",
        delimiter: " ",
      },
    });
    booost.fromTo(".rm", { y: 0, opacity: 0 }, { y: 0, duration: 2, ease: "power3.out", opacity: 0.8 });
    booost.fromTo(".dw", { x: 0, opacity: 0 }, { x: 0, duration: 2, ease: "power1.out", opacity: 0.8 });

    let boss = gsap.timeline({
      scrollTrigger: {
        smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
        effects: true, // looks for data-speed and data-lag attributes on elements
        smoothTouch: 0.1,
        trigger: ".dost",
        start: "top 70%",
        end: "bottom top",
        toggleActions: "restart none none none",
        opacity: 0,
        // markers: true,
      },
    });
    boss.fromTo(".who1", { x: -400, opacity: 0 }, { x: 0, duration: 2, ease: "power1.out", opacity: 0.8 });
    boss.fromTo(".who2", { y: -200, opacity: 0 }, { y: 0, duration: 2, ease: "power3.out", opacity: 0.8 });
    boss.fromTo(".yes2", { x: -400, opacity: 0 }, { x: 0, duration: 2, ease: "power1.out", opacity: 0.8 });
    boss.fromTo(".yes3", { y: 0, opacity: 0 }, { y: 0, duration: 2, ease: "power3.out", opacity: 0.8 });

    boss.to(".boox", {
      duration: 2,
      text: {
        value: "Rojim Maner",

        newClass: " ",
        delimiter: "",
      },
    });
  }, [])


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
      <div className={`${Style.backgroundPicR} dost`}>
        <div className="relative p-14">
          {/* left */}
          <div className="flex justify-start " >
            <div className="hidden md:block who1">
              <img src="/plate.png" alt="" />
            </div>
            <div className="pl-5 flex md:flex-col flex-col-reverse items-start justify-between w-full">

              <div className="flex gap-4 who2">
                <img src="/ps.png" alt="" className='w-16' />
                <img src="/adobe.png" alt="" className='w-16' />
              </div>

              <div className=" md:w-[600px]  text-white text-lg  ">
                <p className='booox'>

                </p>
              </div>

              <div className="flex flex-col md:flex-row items-end justify-between  w-full ">
                <div className="rm">
                  <img src="/rojim.png" alt="" className='' />
                </div>
                <div className="flex flex-col-reverse md:flex-col md:items-end  md:gap-[70px] items-center justify-center md:justify-between">
                  <div className="dw">
                    <a download href='/PramodKesarkar.pdf' className='md:text-[28px] text-white p-4 cursor-pointer relative inline-flex h-fit w-fit rounded-full border border-blue-100/20 bg-blue-200/10 outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-md after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 mb-5 md:mb-0'>Download CV</a>
                  </div>
                  <div className="">
                    <h2 className='boox md:text-[100px] text-[40px] my-2 md:my-0 text-center  font-black text-white  md:leading-[72px]'></h2>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* right */}
          {/* <div className="yes1 md:absolute right-14 top-14">
            <img src="/pen.png" alt="" />
          </div> */}
          <div className="yes3 md:absolute right-14 top-14">
            {/* <img src="/pen.png" alt="" /> */}
            <img src="/design1.png" alt="" className='' />
          </div>
          <div className="yes2 md:absolute top-[410px] left-[630px] hidden md:block">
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
                  delay: 1000,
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
                      {/* <h2 className='text-center text-lg mx-auto p-2 text-white'>{items.title}</h2> */}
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
          <div className={`md:grid grid-cols-3  gap-4  p-2`}>
            <div className={` w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 md:m-0`}>
              <input type="text" name='name' onChange={(e) => setFormdata({ ...formdata, name: e.target.value })} placeholder='Name' className={`w-full bg-transparent p-2`} />
            </div>
            <div className={`w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 md:m-0`}>
              <input type="email" name='email' onChange={(e) => setFormdata({ ...formdata, email: e.target.value })} placeholder='Email' className={`w-full bg-transparent p-2`} />
            </div>
            <div className={`w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 md:m-0`}>
              <input type="tel" name='phone' onChange={(e) => setFormdata({ ...formdata, phone: e.target.value })} placeholder='Tel No.' className={`w-full bg-transparent p-2`} />
            </div>
            <div className="col-span-3 w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 md:m-0">
              <select className={`bg-transparent w-full p-2`} defaultValue={'nothing'} onChange={(e) => setFormdata({ ...formdata, service: e.target.value })} name='service'>
                <option value="nothing" className='bg-[#021F3F]' disabled >Choose Service</option>
                <option value="Graphic Design" className='bg-[#021F3F]'>Graphic Design</option>
                <option value="Motion Graphics" className='bg-[#021F3F]'>Motion Graphics</option>
                <option value="Video Editing" className='bg-[#021F3F]'>Video Editing</option>
                <option value="Illustrations" className='bg-[#021F3F]'>Illustrations</option>
                <option value="3D Models" className='bg-[#021F3F]'>3D Models</option>
              </select>
            </div>
            <div className="col-span-3 row-start-3 w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 md:m-0">
              <textarea rows="2" name='message' onChange={(e) => setFormdata({ ...formdata, message: e.target.value })} placeholder='Message' className={`bg-transparent w-full r p-2 `}></textarea>
            </div>

          </div>
          <div className="mt-10  w-full flex justify-center">
            <button className={`${Style.radBorder} text-lg  p-4 cursor-pointer relative inline-flex h-fit  md:w-fit  rounded-full border border-blue-100/20 bg-blue-200/10 outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-md after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2`} type='submit'>Enquire Now</button>
          </div>
        </form>

      </div>
      <footer className="text-gray-600 body-font">
        <div className="container px-5 py-8 mx-auto flex items-center sm:flex-row flex-col">
          <a className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
            <img src="/LOGOO.png" alt="" className='w-20' />
            {/* <span className="ml-3 text-xl">Tailblocks</span> */}
          </a>
          <p className="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">© 2024 Prerna -
            <a href="https://twitter.com/knyttneve" className="text-gray-600 ml-1" rel="noopener noreferrer" target="_blank">@prernaKangtani</a>
          </p>
          <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
            <a className="text-gray-500">
              <svg fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-500">
              <svg fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-500">
              <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-5 h-5" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-500">
              <svg fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" className="w-5 h-5" viewBox="0 0 24 24">
                <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                <circle cx="4" cy="4" r="2" stroke="none"></circle>
              </svg>
            </a>
          </span>
        </div>
      </footer>
    </div>
  )
}

export default Page
