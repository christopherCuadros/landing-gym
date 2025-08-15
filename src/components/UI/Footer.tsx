import { BiLogoFacebook } from "react-icons/bi"
import { BsTiktok } from "react-icons/bs"
import { FaInstagram } from "react-icons/fa"
import { scrollToSectionWithHeaderOffset } from "../../utils/ScrollToSection"

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black via-yellow/90 to-primary-yellow py-16">
      <div className="w-[90%] max-w-screen-2xl mx-auto flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-3">
          <div className="flex flex-col gap-2">
            <img src="/logo.webp" alt="Logo" title="Logo" className="w-[250px]" />
            <p className="font-montserrat text-sm text-white">Más que un gimnasio, una comunidad</p>
            <div className="flex gap-3">
              <div className="p-2 bg-white text-primary-yellow rounded-full text-2xl border border-black hover:bg-black cursor-pointer duration-200"><BiLogoFacebook /></div>
              <div className="p-2 bg-white text-primary-yellow rounded-full text-2xl border border-black hover:bg-black cursor-pointer duration-200"><FaInstagram /></div>
              <div className="p-2 bg-white text-primary-yellow rounded-full text-2xl border border-black hover:bg-black cursor-pointer duration-200"><BsTiktok /></div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-black-ops-one text-white text-3xl">Empresa</h3>
            <div className="flex flex-col gap-1 items-start font-montserrat text-white">
              <button className="lg:text-sm hover:text-black" onClick={() => scrollToSectionWithHeaderOffset("#services")}>Servicios</button>
              <button className="lg:text-sm hover:text-black" onClick={() => scrollToSectionWithHeaderOffset("#testimonials")}>Testimonios</button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-black-ops-one text-white text-3xl">Soporte</h3>
            <div className="flex flex-col gap-1 items-start font-montserrat text-white">
              <button className="lg:text-sm hover:text-black">Centro de ayuda</button>
              <button className="lg:text-sm hover:text-black">Feedback</button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-black-ops-one text-white text-3xl">Contactanos</h3>
            <div className="flex flex-col gap-1 items-start font-montserrat text-white">
              <button className="lg:text-sm">+51 977-683-885</button>
              <button className="lg:text-sm">contacto@fitness.com</button>
            </div>
          </div>
        </div>
        <div className="w-full h-1 bg-gradient-to-r from-white/10 via-white to-white/10 rounded-md"/>
        <p className="font-montserrat text-white text-sm text-center">Copyrigtht © 2025  Fitness, Inc. Todos los derechos reservados</p>
      </div>
    </footer>
  )
}
export default Footer