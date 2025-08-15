import TestimonialCard from "../components/cards/TestimonialCard"

const Home = () => {
  return (
    <main className="overflow-hidden"  data-aos="fade-up" data-aos-duration="1000">
      {/* Banner */}
      <section className="min-h-[100vh] w-full bg-gradient-to-b from-black via-yellow/90 to-primary-yellow relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-screen-2xl  flex flex-col gap-5 lg:gap-10 items-start">
          <h4 className="font-black-ops-one text-white text-3xl sm:mt-16 md:text-5xl lg:text-7xl">
            LA FORMA MÁS RÁPIDA <br className="hidden lg:block"/> DE CONVERTIRSE EN UN <br className="hidden lg:block" /> MEJOR ATLETA
          </h4>

          <p className="text-white font-montserrat">
            Obtenga resultados reales en fitnes con un plan que se adapte a sus negocios
          </p>

          <button type="button" className="border border-black hover:bg-black duration-200 active:scale-95 rounded-full py-2 px-4 text-white font-baloo font-semibold text-lg">
            Sobre Nosotros
          </button>
        </div>
        <figure className="absolute bottom-0 right-0 w-[400px] sm:w-[250px] md:w-[600px] lg:w-[800px]">
          <img src="/img-banner.webp" alt="Banner" title="Banner" className="w-full h-full object-contain" />
        </figure>
      </section>

      <section className="w-[90%] max-w-screen-2xl mx-auto py-16 flex flex-col md:flex-row gap-6">
        <div className="w-full" data-aos="fade-right" data-aos-duration="1000">
          <figure className="border border-primary-yellow p-2 rounded-xl">
            <img src="/dedicate.webp" alt="Dedicate" title="Dedicate" className="w-full h-full object-contain rounded-lg" />
          </figure>
        </div>

        <div className="w-full flex flex-col justify-center gap-5 items-start" data-aos="fade-left" data-aos-duration="1000">
          <h4 className="font-black-ops-one text-primary-yellow text-4xl md:text-2xl lg:text-4xl">DEDICADO A ENCENDER TU PASIÓN POR LA SALUD</h4>
          <p className="font-montserrat text-white">
            En Fitnes, creemos que la salud es una elección diaria. Te ofrecemos las herramientas, el espacio y el apoyo para que entrenes con propósito y vivas al máximo cada día.
          </p>

          <button type="button" className="border border-primary-yellow rounded-full bg-primary-yellow/50 font-baloo font-semibold text-white py-1 px-4 active:scale-95 hover:bg-primary-yellow/70 duration-200">
            Sobre Nosotros
          </button>
        </div>
      </section>

      <section id="services" className="w-[90%] max-w-screen-2xl mx-auto py-16 flex flex-col gap-3 md:gap-5">
        <h4 className="font-black-ops-one text-primary-yellow text-3xl sm:text-4xl lg:text-5xl" data-aos="zoom-in" data-aos-duration="1000">
          AYUDÁNDOTE A LLEGAR <br className="hidden lg:block" /> MAS ALTO Y LOGRAR MÁS
        </h4>
        <div className="flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-row justify-center gap-6">
          <div className="flex flex-col gap-3 lg:mt-20 max-w-xs" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
            <figure className="border border-primary-yellow p-2 rounded-xl max-h-[500px]">
              <img src="/class.webp" alt="Imagen" title="Imagen" className="w-full h-full object-cover rounded-lg" />
            </figure>
            <div className="flex flex-col gap-3">
              <h3 className="font-black-ops-one text-primary-yellow text-3xl text-center">
                CLASES
              </h3>
              <p className="text-[#8D8D8D] font-montserrat text-justify">
                Conecta, muévete y diviértete en nuestras clases dinámicas. Ofrecemos desde funcional y HIIT hasta yoga y zumba. ¡Siempre hay algo para vos!
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:mt-10 max-w-xs" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
            <figure className="border border-primary-yellow p-2 rounded-xl max-h-[500px]">
              <img src="/entrenador-personal.webp" alt="Imagen" title="Imagen" className="w-full h-full object-cover rounded-lg" />
            </figure>
            <div className="flex flex-col gap-3">
              <h3 className="font-black-ops-one text-primary-yellow text-3xl text-center">
                ENTRENADOR PERSONAL
              </h3>
              <p className="text-[#8D8D8D] font-montserrat text-justify">
                Alcanza tus objetivos con un plan 100% personalizado. Nuestros entrenadores te guían paso a paso para que entrenes con seguridad y resultados reales.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 max-w-xs" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800">
            <figure className="border border-primary-yellow p-2 rounded-xl max-h-[500px]">
              <img src="/cargos-pesados.webp" alt="Imagen" title="Imagen" className="w-full h-full object-cover rounded-lg" />
            </figure>
            <div className="flex flex-col gap-3">
              <h3 className="font-black-ops-one text-primary-yellow text-3xl text-center">
                CARGOS PESADOS
              </h3>
              <p className="text-[#8D8D8D] font-montserrat text-justify">
                ¿Buscas fuerza y potencia? Nuestra zona de peso libre y máquinas profesionales está diseñada para entrenamientos intensos y progresivos.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-[90%] max-w-screen-2xl mx-auto py-16 relative flex flex-col gap-5">
        <h3 className="font-black-ops-one text-primary-yellow text-4xl lg:text-6xl" data-aos="fade-right" data-aos-duration="1000">
          ¿Estás listo para <br /> transformar tu <br />
          cuerpo y tu <br /> mente?
        </h3>
        <p className="font-montserrat text-white" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
          ¡Únete a Fitness hoy y entrena con los mejores! <br /> Planes accesibles, entrenadores certificados y resultados reales.
        </p>

        <div data-aos="fade-right" data-aos-duration="1000" data-aos-delay="300">
          <h5 className="font-black-ops-one text-primary-yellow text-4xl">Beneficios</h5>
          <ul className="list-disc font-montserrat text-white ml-5">
            <li>
              Atención personalizada 
            </li>
            <li>
              Profesionales con experiencia y vocación
            </li>
            <li>
              Consultas sin estrés y con cariño
            </li>
          </ul>
        </div>

        <figure className="hidden md:block absolute bottom-0 right-0 md:-right-36 md:w-[500px] lg:w-[700px]">
          <img src="/benefits.webp" alt="Imagen" title="Imagen" loading="lazy" className="w-full h-full object-contain" />
        </figure>

         <figure className="flex md:hidden justify-center items-center">
          <img src="/benefits.webp" alt="Imagen" title="Imagen" loading="lazy" className="w-[700px]" />
        </figure>
      </section>

      <section id="testimonials" className="w-[90%] max-w-screen-2xl mx-auto py-16 flex flex-col gap-5">
        <h4 className="font-black-ops-one text-primary-yellow text-4xl lg:text-5xl text-center" data-aos="zoom-out" data-aos-duration="1000" data-aos-delay="100">TESTIMONIOS DE CLIENTES</h4>

        <p className="text-white font-montserrat text-center" data-aos="zoom-out" data-aos-duration="1000" data-aos-delay="300">
          Quienes entrenan con nosotros sienten la diferencia y Descubre lo que dicen nuestros miembros sobre su experiencia en Fitnes.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
          <TestimonialCard
            imageSrc="/women-testimonial.webp"
            age={32}
            name="Lucia Reyes"            
            testimonial="Entrenar en Fitness cambió mi vida. El ambiente es motivador y los entrenadores realmente se preocupan por tu progreso."
          />
          <TestimonialCard
            imageSrc="/martin-testimonial.webp"
            age={45}
            name="Martin Garcia"            
            testimonial="Volví a entrenar después de años y me sentí acompañado desde el primer día. ¡Ya bajé 8 kilos y sigo con todo!"
          />
          <TestimonialCard
            imageSrc="/camila-testimonial.webp"
            age={27}
            name="Camila Sanchez"            
            testimonial="Me encanta la variedad de clases, siempre hay algo nuevo. Además, el lugar está impecable y bien equipado."
          />
        </div>
      </section>

    </main>
  )
}
export default Home