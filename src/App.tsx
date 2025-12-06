import { useState } from 'react'

function App() {
  const [backgroundImage, setBackgroundImage] = useState('https://ext.same-assets.com/1851443150/2787414419.jpeg')
  const [backgroundStyle, setBackgroundStyle] = useState('linear-gradient(rgba(27,73,115,0.11) 38%, rgba(1,29,55,0.92) 100%)')

  const categories = [
    {
      title: 'MOTOCICLETAS',
      description: 'Creamos valor excepcional y experiencias únicas que enriquecen la vida de los amantes de las dos ruedas.',
      link: 'https://www.incolmotos-yamaha.com.co/home/',
      image: 'https://ext.same-assets.com/1851443150/2787414419.jpeg',
      background: 'linear-gradient(rgba(27,73,115,0.11) 38%, rgba(1,29,55,0.92) 100%)'
    },
    {
      title: 'MUSICAL',
      description: 'Compartimos la pasión, creatividad y el performance musical de alto nivel.',
      link: 'https://tienda.incolmotos-yamaha.com.co/instrumentos-musicales',
      image: 'https://www.incolmotos-yamaha.com.co/wp-content/uploads/2020/07/musical-back.jpg',
      background: 'linear-gradient(rgba(37,4,70,0.11) 38%, rgba(37,4,70,0.92) 100%)'
    },
    {
      title: 'YAMAHA SERVICIOS FINANCIEROS',
      description: 'Confía en quien mejor te conoce. Cumplir tu sueño de tener una Yamaha ahora es más fácil.',
      link: 'https://www.yamahamotor-financiera.com.co/',
      image: 'https://www.incolmotos-yamaha.com.co/wp-content/uploads/2023/07/background_faqs-scaled-1.webp',
      background: 'linear-gradient(rgba(42,11,17,0.11) 38%, rgba(42,11,17,0.92) 100%)'
    },
    {
      title: 'BICICLETAS YAMAHA',
      description: 'Yamaha es reconocida como marca pionera en Ebikes, con más de 2 millones de bicicletas vendidas y 4 millones de unidades de transmisión creadas para empoderar a nuestros clientes.',
      link: 'https://www.incolmotos-yamaha.com.co/bicicletas/',
      image: 'https://www.incolmotos-yamaha.com.co/wp-content/uploads/2022/04/banner_prehomeBicicletas.jpg',
      background: 'linear-gradient(rgba(27,106,115,0.11) 38%, rgba(27,103,115,0.92) 100%)'
    }
  ]

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat transition-all duration-600"
      style={{
        backgroundImage: `url(${backgroundImage})`
      }}
    >
      <div
        className="absolute inset-0 transition-all duration-600"
        style={{ background: backgroundStyle }}
      />

      <div className="relative z-10 min-h-screen flex flex-col px-4 md:px-10">
        {/* Header */}
        <header className="py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-5">
            <div className="flex-shrink-0">
              <a href="https://www.incolmotos-yamaha.com.co">
                <img
                  src="https://ext.same-assets.com/1851443150/1209028110.png"
                  alt="Incolmotos Yamaha"
                  className="h-14 w-auto"
                />
              </a>
            </div>

            <div className="flex gap-5 items-center">
              <div className="relative group">
                <button className="border-2 border-white text-white px-7 py-3 rounded-full font-medium text-sm uppercase tracking-wide flex items-center gap-2 hover:bg-white/10 transition-all">
                  OTROS ENLACES
                  <span className="text-xl">▼</span>
                </button>
                <div className="absolute hidden group-hover:block top-full left-0 mt-2 bg-white rounded-lg min-w-[250px] shadow-xl overflow-hidden">
                  <a href="https://www.incolmotos-yamaha.com.co/fundacion/" className="block px-5 py-4 text-gray-700 hover:bg-gray-100 border-b border-gray-200 text-sm">Fundación Incolmotos Yamaha</a>
                  <a href="https://www.incolmotos-yamaha.com.co/trabaja-con-nosotros/" className="block px-5 py-4 text-gray-700 hover:bg-gray-100 border-b border-gray-200 text-sm">Trabaja con nosotros</a>
                  <a href="https://www.incolmotos-yamaha.com.co/distribuidores/" className="block px-5 py-4 text-gray-700 hover:bg-gray-100 border-b border-gray-200 text-sm">Portal distribuidores</a>
                  <a href="https://www.incolmotos-yamaha.com.co/seleccion-consulta/" className="block px-5 py-4 text-gray-700 hover:bg-gray-100 text-sm">Contacto</a>
                </div>
              </div>

              <a
                href="https://www.tienda-yamaha.com.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1B4973] text-white px-7 py-3 rounded-full font-semibold text-sm uppercase tracking-wide flex items-center gap-2 hover:bg-[#ED1744] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red-500/40 transition-all"
              >
                TIENDA YAMAHA
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </a>
            </div>
          </div>
        </header>

        {/* Categories Grid */}
        <div className="flex-1 flex items-center py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 w-full">
            {categories.map((category) => (
              <div
                key={category.title}
                className="bg-black/30 backdrop-blur-md border-2 border-white/20 rounded-2xl p-8 flex flex-col gap-4 hover:bg-black/50 hover:border-white/40 hover:-translate-y-2 hover:shadow-2xl transition-all duration-400 cursor-pointer min-h-[320px]"
                onMouseEnter={() => {
                  setBackgroundImage(category.image)
                  setBackgroundStyle(category.background)
                }}
                onMouseLeave={() => {
                  setBackgroundImage('https://ext.same-assets.com/1851443150/2787414419.jpeg')
                  setBackgroundStyle('linear-gradient(rgba(27,73,115,0.11) 38%, rgba(1,29,55,0.92) 100%)')
                }}
              >
                <h2 className="text-white text-xl font-bold uppercase tracking-wider leading-tight mb-2">
                  {category.title}
                </h2>
                <p className="text-white/90 text-sm leading-relaxed flex-1">
                  {category.description}
                </p>
                <a
                  href={category.link}
                  className="border-2 border-white text-white px-7 py-3 rounded-full font-semibold text-sm uppercase text-center hover:bg-white hover:text-[#1B4973] hover:translate-x-1 transition-all tracking-wider inline-block"
                >
                  ENTRAR
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="py-5 text-center">
          <small className="text-white/70 text-xs">
            Incolmotos Yamaha S.A. Nit. 890916911-6 Km. 20 autopista norte, costado oriental, vía Girardota.
          </small>
        </footer>
      </div>
    </div>
  )
}

export default App;
