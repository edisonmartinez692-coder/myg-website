import Image from "next/image";
export default function MYGWebsite() {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-green-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-24 h-24 rounded-2xl bg-white shadow-lg flex items-center justify-center border overflow-hidden">
                <img
                  src="/logo.png"
                  alt="MYG Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-light leading-tight mb-6">
              Plásticos y <span className="font-semibold">Soluciones</span>
            </h1>

            <p className="text-lg text-zinc-600 mb-8 max-w-xl">
              Fabricación de productos plásticos y servicio de maquila para empresas y negocios.
              Calidad, flexibilidad y soluciones a la medida.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/573229620934"
                className="px-6 py-3 rounded-2xl bg-green-500 text-white font-medium shadow-lg hover:scale-105 transition"
              >
                WhatsApp
              </a>

              <a
                href="#productos"
                className="px-6 py-3 rounded-2xl border border-zinc-300 bg-white hover:bg-zinc-50 transition"
              >
                Ver productos
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative">
            <div className="bg-black rounded-[2rem] p-10 shadow-2xl overflow-hidden relative min-h-[320px] flex items-center">
              <div className="absolute top-0 right-0 w-32 h-full bg-cyan-500" />
              <div className="absolute top-0 right-16 w-32 h-full bg-red-500 rotate-12" />
              <div className="absolute top-0 right-32 w-32 h-full bg-amber-400 rotate-12" />
              <div className="absolute top-0 right-48 w-32 h-full bg-green-500 rotate-12" />

              <div className="relative z-10 max-w-md">
                <h2 className="text-white text-3xl font-semibold mb-4">
                  Soluciones plásticas para cada necesidad
                </h2>

                <p className="text-zinc-300 leading-relaxed">
                  Producción, maquila y distribución de productos plásticos con atención personalizada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
            <div>
              <h2 className="text-4xl font-semibold mb-2">Productos</h2>
              <p className="text-zinc-600">Catálogo principal de MYG</p>
            </div>

            <div className="h-2 w-40 rounded-full bg-gradient-to-r from-cyan-500 via-red-500 via-amber-400 to-green-500" />
          </div>

          <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-zinc-200">
            {/* TABLE HEADER */}
            <div className="grid grid-cols-5 bg-zinc-900 text-white font-medium text-center py-4 text-sm md:text-base">
              <div>Código</div>
              <div>Producto</div>
              <div>Descripción</div>
              <div>Medidas</div>
              <div>Precio</div>
            </div>

            {/* PRODUCT ROW */}
            <div className="grid grid-cols-5 items-center text-center border-b border-zinc-200 py-6 px-4 hover:bg-zinc-50 transition text-sm md:text-base">
              <div className="font-semibold">P001</div>
              <div>Tapa 38 Seguridad</div>
              <div>Tapa plástica de seguridad</div>
              <div>21.8 x 37.9 x 41.3 mm</div>
              <div className="text-zinc-400">Consultar</div>
            </div>

            {/* EMPTY ROWS */}
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="grid grid-cols-5 items-center text-center border-b border-zinc-100 py-6 px-4 text-zinc-300"
              >
                <div>—</div>
                <div>—</div>
                <div>—</div>
                <div>—</div>
                <div>—</div>
              </div>
            ))}

            {/* SERVICES */}
            <div className="grid md:grid-cols-4 gap-6 p-8">
              <div className="rounded-3xl border p-6 hover:shadow-lg transition bg-zinc-50">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 text-2xl mb-4">
                  ⚙️
                </div>
                <h3 className="font-semibold text-xl mb-2">Maquila</h3>
                <p className="text-zinc-600">
                  Producción y procesos personalizados para tu negocio.
                </p>
              </div>

              <div className="rounded-3xl border p-6 hover:shadow-lg transition bg-zinc-50">
                <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 text-2xl mb-4">
                  ✓
                </div>
                <h3 className="font-semibold text-xl mb-2">Calidad</h3>
                <p className="text-zinc-600">
                  Materiales y procesos enfocados en durabilidad y eficiencia.
                </p>
              </div>

              <div className="rounded-3xl border p-6 hover:shadow-lg transition bg-zinc-50">
                <div className="w-14 h-14 rounded-2xl bg-amber-400/10 flex items-center justify-center text-amber-500 text-2xl mb-4">
                  📦
                </div>
                <h3 className="font-semibold text-xl mb-2">Flexibilidad</h3>
                <p className="text-zinc-600">
                  Producción adaptable según cantidades y necesidades.
                </p>
              </div>

              <div className="rounded-3xl border p-6 hover:shadow-lg transition bg-zinc-50">
                <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-600 text-2xl mb-4">
                  🌱
                </div>
                <h3 className="font-semibold text-xl mb-2">Compromiso</h3>
                <p className="text-zinc-600">
                  Atención personalizada y compromiso ambiental.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="py-20 bg-zinc-900 text-white px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-semibold mb-6">Contáctanos</h2>

            <div className="space-y-4 text-zinc-300 text-lg">
              <p>📞 +57 310 755 36 99</p>
              <p>💬 +57 322 962 09 34</p>
              <p>✉️ MyGplasticosysoluciones@hotmail.com</p>
              <p>📍 Cra 17G #70c - 10 Bogotá D.C - Colombia</p>
            </div>
          </div>

          <div className="bg-white text-zinc-900 rounded-[2rem] p-8 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-6">Solicita una cotización</h3>

            <div className="grid gap-4">
              <input
                type="text"
                placeholder="Nombre"
                className="border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                type="email"
                placeholder="Correo electrónico"
                className="border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <textarea
                placeholder="Describe tu solicitud"
                rows={5}
                className="border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <button className="bg-black text-white py-3 rounded-2xl hover:scale-[1.02] transition">
                Enviar solicitud
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

