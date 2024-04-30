"use client"
import React from 'react'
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

    const carousel = [
        {
            img: '/adobe.png',
            title: 'Godrej Agrovet',
        },
        {
            img: '/logo.png',
            title: 'GRI Towers India, Kolhapur',
        },
        {
            img: '/design.png',
            title: 'Piaggio Vehicles, Baramati',
        },
        {
            img: '/adobe.png',
            title: 'Godrej Agrovet',
        },
        {
            img: '/logo.png',
            title: 'GRI Towers India, Kolhapur',
        },
        {
            img: '/design.png',
            title: 'Piaggio Vehicles, Baramati',
        },
    ]
    return (
        <div className={`bg-[#021F3F]`}>
            <div className="container px-5 py-4 mx-auto mb-10 mt-5">
                <div className=" px-4 flex flex-col ">

                    <h2 className='text-xl font-bold pt-6 pb-4 text-center mb-2 text-blue-900'>A Showcase of Our Successful Endeavors</h2>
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
                                        <h2 className='text-center text-lg mx-auto p-2'>{items.title}</h2>
                                        <img src={items.img} className=" mx-auto rounded-md w-full h-full" />

                                        {/* <h2 className='text-center mx-auto'>{items.price}</h2> */}
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>

                    </Carousel>

                </div>
            </div>
        </div>
    )
}

export default page
