"use client"
import { React, useState, useRef, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Style from "@/css/home.module.css"
import Autoplay from "embla-carousel-autoplay"
import { FaYoutube, FaInstagram, FaLinkedinIn } from "react-icons/fa";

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
        <div>

            <section className='md:hide'>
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
                    <div className={`${Style.backgroundPicR} `}>
                        <div className="relative p-10">
                            {/* left */}
                            <div className="flex justify-start " >

                                <div className="flex  flex-col items-start justify-between w-full">
                                    <div className="flex flex-col  items-center justify-center  w-full ">
                                        <div className="">
                                            <img src="/image 3.png" alt="" className='' />
                                        </div>
                                        <div className="flex flex-col  items-center justify-center ">
                                            <div className="">
                                                <h2 className=' text-[40px] my-2  text-center  font-black text-white  md:leading-[72px]'>ROJIM MANER</h2>
                                            </div>
                                            <div className="">
                                                <a download href='/rojim.pdf' className=' text-white p-4 cursor-pointer relative inline-flex h-fit w-fit rounded-full border border-blue-100/20 bg-blue-200/10 outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-md after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 my-5 '>Download CV</a>
                                            </div>
                                        </div>
                                    </div>


                                    <div className="my-5 text-white text-lg  ">
                                        <p className='text-center'>
                                            As a graphic designer, I specialize in turning concepts and ideas into eye-catching graphics. With a sharp eye for detail and a love of creativity, I seek to create unique and striking graphics that capture audiences and successfully deliver concepts. Whether it is branding, graphics, or digital media, I strive to bring innovation and visual perfection to every project I work on.
                                        </p>
                                    </div>
                                    <div className="flex gap-2 my-4 ">
                                        <div className="mt-36">
                                            <img src="/plate.png" alt="" className='w-6' />
                                        </div>
                                        <div className="flex flex-col  gap-2 my-4">
                                            <div className="flex items-start justify-start gap-4 -ml-10 my-4 ">
                                                <img src="/ps.png" alt="" className='w-16' />
                                                <img src="/adobe.png" alt="" className='w-16' />
                                            </div>
                                            <div className="flex items-end justify-end ">
                                                <img src="/Vector.png" alt="" className='w-28' />
                                                <img src="/design1.png" alt="" className='w-56' />
                                            </div>
                                        </div>
                                    </div>
                                </div>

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
                                            <CarouselItem key={index} className=" flex items-center ">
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
                        <form onSubmit={handleSubmitt} className={`${Style.skewr} text-xl w-full  text-white rounded-md px-4  py-5`}>
                            <h2 className='p-2 mx-4'>Let us Work Together</h2>
                            <div className={`md:grid grid-cols-3  gap-4  p-2`}>
                                <div className={` w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 `}>
                                    <input type="text" name='name' onChange={(e) => setFormdata({ ...formdata, name: e.target.value })} placeholder='Name' className={`w-full bg-transparent p-2 focus:outline-none`} />
                                </div>
                                <div className={`w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 `}>
                                    <input type="email" name='email' onChange={(e) => setFormdata({ ...formdata, email: e.target.value })} placeholder='Email' className={`w-full bg-transparent p-2 focus:outline-none`} />
                                </div>
                                <div className={`w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 md:m-0`}>
                                    <input type="tel" name='phone' onChange={(e) => setFormdata({ ...formdata, phone: e.target.value })} placeholder='Tel No.' className={`w-full bg-transparent p-2 focus:outline-none`} />
                                </div>
                                <div className="col-span-3 w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 ">
                                    <select className={`bg-transparent w-full p-2 focus:outline-none`} defaultValue={'nothing'} onChange={(e) => setFormdata({ ...formdata, service: e.target.value })} name='service'>
                                        <option value="nothing" className='bg-[#021F3F]' disabled >Choose Service</option>
                                        <option value="Social Media Graphics" className='bg-[#021F3F]'>Social Media Graphics</option>
                                        <option value="Banner Design" className='bg-[#021F3F]'>Banner Design</option>
                                        <option value="Logo Design" className='bg-[#021F3F]'>Logo Design</option>
                                        <option value="Advertisement Design" className='bg-[#021F3F]'>Advertisement Design</option>
                                        <option value="Image Editing" className='bg-[#021F3F]'>Image Editing</option>
                                    </select>
                                </div>
                                <div className="col-span-3 row-start-3 w-full bg-transparent p-2 cursor-pointer relative inline-flex h-fit rounded-full border border-blue-100/20  outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-lg after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2 m-2 ">
                                    <textarea rows="2" name='message' onChange={(e) => setFormdata({ ...formdata, message: e.target.value })} placeholder='Message' className={`bg-transparent w-full r p-2  focus:outline-none`}></textarea>
                                </div>

                            </div>
                            <div className="my-5  w-full flex justify-center">
                                <button className={`${Style.radBorder} text-lg  p-4 cursor-pointer relative inline-flex h-fit    rounded-full border border-blue-100/20 bg-blue-200/10 outline-none ring-[blue-300] transition-colors after:absolute after:inset-0 after:-z-10 after:animate-pulse after:rounded-full after:bg-blue-100 after:bg-opacity-0 after:blur-md after:transition-all after:duration-500 hover:border-blue-200/40 hover:text-blue-300 after:hover:bg-opacity-15 focus:ring-2`} type='submit'>Enquire Now</button>
                            </div>
                        </form>

                    </div>
                    <footer className="text-gray-600 body-font">
                        <div className="container px-5 py-8 mx-auto flex items-center sm:flex-row flex-col">
                            <a className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
                                <img src="/LOGOO.png" alt="" className='w-20' />
                                {/* <span className="ml-3 text-xl">Tailblocks</span> */}
                            </a>
                            <p className="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">© 2024 -
                                <a href="https://prerna-portfolio-seven.vercel.app/" className="text-gray-600 ml-1" rel="noopener noreferrer" target="_blank">Designed and Developed by Prerna Kangtani</a>
                            </p>
                            <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
                                <a className="ml-3 text-gray-500" href='https://www.youtube.com/@rojimgaming' target='_blank'>
                                    <FaYoutube className='h-6 w-6' />
                                </a>
                                <a className="ml-3 text-gray-500" href='https://www.instagram.com/rm_graphics_7?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' target='_blank'>
                                    <FaInstagram className='h-6 w-6' />
                                </a>
                                <a className="ml-3 text-gray-500" href='https://www.linkedin.com/in/rojim-maner-166a94259/' target='_blank'>
                                    <FaLinkedinIn className='h-6 w-6' />
                                </a>
                            </span>
                        </div>
                    </footer>
                </div>
            </section>
        </div>
    )
}

export default Page
