import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { HiMapPin } from "react-icons/hi2";
import { scrollToSectionWithHeaderOffset } from "../../utils/ScrollToSection";
import { openWhatsApp } from "../../utils/openWhatsapp";
import { RiMenuAddFill } from "react-icons/ri";

// Links de contacto
const navLinks = [
  { name: "Servicios", href: "#services" },
  { name: "Testimonios", href: "#testimonials" }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`${
          isScrolled ? "bg-primary-yellow" : "bg-transparent"
        } fixed top-0 w-full z-[9999] transition-colors duration-300`}
      >
        <nav className="flex justify-between max-w-screen-2xl w-[90%] mx-auto items-center py-4">
          <button className="max-w-[150px]">
            <img
              src="/logo.webp"
              alt="Logo"
              title="Logo"
              className="w-full h-full object-contain"
            />
          </button>

          <div className="hidden lg:flex gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSectionWithHeaderOffset(link.href)}
                className={`font-baloo text-white text-lg font-semibold ${
                  isScrolled ? "hover:text-black" : ""
                } duration-200`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex gap-4 items-center">
            <button
              type="button"
              className={` text-2xl bg-primary-yellow/50 border  rounded-full p-1 ${
                isScrolled
                  ? "border-black hover:bg-black/70 text-black"
                  : "border-primary-yellow hover:bg-primary-yellow/70 text-white"
              } duration-200`}
            >
              <HiMapPin />
            </button>
            <button
              className={`bg-primary-yellow/50 rounded-full py-1 px-4 font-baloo font-semibold  border  ${
                isScrolled
                  ? "border-black hover:bg-black/70 text-black"
                  : "border-primary-yellow hover:bg-primary-yellow/70 text-white"
              }`}
            >
              Reservar
            </button>
          </div>

          <button onClick={toggleMenu} className="text-white text-2xl lg:hidden">
            <RiMenuAddFill />
          </button>
        </nav>
      </header>

      <div
        onClick={toggleMenu}
        className={`fixed inset-0 bg-black/90 z-[9999] duration-300 transition-all ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      />

      <div
        className={`fixed inset-0 bg-primary z-[9999] w-[80vw] px-5 py-10 delay-300 flex flex-col gap-5 duration-300 transition-all ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="max-w-[140px]">
          <img
            src="/logo.webp"
            alt="Logo Petchop"
            title="Logo Petshop"
            loading="lazy"
            className="w-full h-full object-contain"
          />
        </div>

        <nav className="flex flex-col items-start gap-2">
          {navLinks.map((link, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollToSectionWithHeaderOffset(link.href)}
              className="font-baloo text-white font-normal text-lg hover:text-accent-yellow active:scale-95 duration-150"
            >
              {link.name}
            </button>
          ))}
        </nav>

        <div className="flex gap-4 items-center">
          <button
            type="button"
            className="flex gap-1 items-center border border-accent-yellow bg-accent-yellow/20 text-white text-xl py-1 px-4 rounded-md"
          >
            <FaMapMarkerAlt />{" "}
            <span className="font-baloo font-semibold text-lg">Ubicación</span>
          </button>

          <button
            type="button"
            onClick={() =>
              openWhatsApp("Hola me gustaría reservar un servicio de gimnasio")
            }
            className="border border-accent-yellow bg-accent-yellow/20 text-white rounded-md py-1 px-4 font-baloo font-semibold text-lg"
          >
            Reservar
          </button>
        </div>
      </div>
    </>
  );
};
export default Header;
