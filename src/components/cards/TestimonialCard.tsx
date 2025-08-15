import type { FC } from "react";
import { IoIosStar } from "react-icons/io"

interface TestimonialCardProps {
    imageSrc: string;
    name: string;
    age: number;
    testimonial: string;
}

const TestimonialCard:FC<TestimonialCardProps> = ({imageSrc, name, age, testimonial}) => {
  return (
    <div className="flex flex-col lg:flex-row gap-2 border-2 border-primary-yellow rounded-lg p-3" data-aos="flip-left" data-aos-duration="1000" data-aos-delay="100">
        <figure className="w-full">
            <img src={imageSrc} alt={name} title={name} className="lg:max-w-[200px] rounded-md" />
        </figure>
        <div className="text-white flex flex-col gap-3 lg:gap-1">
            <h4 className="font-black-ops-one text-2xl">{name}</h4>
            <div className="flex justify-between items-center lg:flex-col lg:gap-1">
                <span className="font-baloo font-semibold">{age} años</span>
                <div className="text-primary-yellow flex gap-1">
                    <IoIosStar />
                    <IoIosStar />
                    <IoIosStar />
                    <IoIosStar />
                    <IoIosStar />
                </div>
            </div>
            <p className="font-montserrat lg:text-xs">
                {testimonial}
            </p>
        </div>
    </div>
  )
}
export default TestimonialCard