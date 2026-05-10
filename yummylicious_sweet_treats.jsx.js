export default function SweetShopHomepage() {
  const featured = [
    {
      name: 'Fizzy Rainbow Belts',
      image:
        'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?q=80&w=1200&auto=format&fit=crop',
      price: '£3.99',
    },
    {
      name: 'Bubblegum Bottles',
      image:
        'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?q=80&w=1200&auto=format&fit=crop',
      price: '£4.49',
    },
    {
      name: 'Sour Mix Bag',
      image:
        'https://images.unsplash.com/photo-1514516870926-205989dbf0a0?q=80&w=1200&auto=format&fit=crop',
      price: '£5.99',
    },
    {
      name: 'Retro Pick & Mix',
      image:
        'https://images.unsplash.com/photo-1581798459219-318e76aecc7d?q=80&w=1200&auto=format&fit=crop',
      price: '£6.49',
    },
  ];

  const categories = [
    'Vegan',
    'Halal',
    'Sour Sweets',
    'Retro',
    'Chocolate',
    'American Candy',
  ];

  return (
    <div className="min-h-screen bg-pink-50 text-gray-900">
      <header className="sticky top-0 z-50 border-b border-pink-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-3xl font-black tracking-tight text-pink-600">
            SweetRush
          </div>

          <nav className="hidden gap-8 text-sm font-semibold md:flex">
            <a href="#" className="hover:text-pink-600">
              Shop
            </a>
            <a href="#" className="hover:text-pink-600">
              Build Your Mix
            </a>
            <a href="#" className="hover:text-pink-600">
              Gifts
            </a>
            <a href="#" className="hover:text-pink-600">
              Rewards
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="rounded-full border border-pink-200 px-5 py-2 text-sm font-semibold hover:bg-pink-100">
              Login
            </button>
            <button className="rounded-full bg-pink-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-300 transition hover:scale-105">
              Cart (2)
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-pink-500 via-fuchsia-500 to-orange-400">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-yellow-200 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur">
              🚚 Free UK delivery over £25
            </div>

            <h1 className="mb-6 text-5xl font-black leading-tight text-white md:text-7xl">
              Build Your
              <span className="block text-yellow-200">Dream Pick & Mix</span>
            </h1>

            <p className="mb-8 max-w-xl text-lg text-pink-100">
              Create custom sweet bags packed with fizzy favourites, retro classics,
              jelly treats and viral TikTok candy.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-8 py-4 text-lg font-bold text-pink-600 shadow-2xl transition hover:scale-105">
                Start Your Mix
              </button>

              <button className="rounded-full border border-white/40 bg-white/10 px-8 py-4 text-lg font-bold text-white backdrop-blur hover:bg-white/20">
                Browse Sweets
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative h-[500px] w-[500px] rounded-[40px] bg-white/10 p-6 backdrop-blur-xl">
              <img
                src="https://images.unsplash.com/photo-1516747773440-f9c7ed29b6d4?q=80&w=1400&auto=format&fit=crop"
                alt="Pick and mix sweets"
                className="h-full w-full rounded-[30px] object-cover shadow-2xl"
              />

              <div className="absolute -left-6 top-10 rounded-3xl bg-white p-5 shadow-2xl">
                <div className="text-sm font-semibold text-gray-500">Trending</div>
                <div className="text-2xl font-black">Sour Mixes 🔥</div>
              </div>

              <div className="absolute -bottom-6 right-10 rounded-3xl bg-pink-600 p-5 text-white shadow-2xl">
                <div className="text-sm">Starting from</div>
                <div className="text-3xl font-black">£3.99</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black">Shop By Category</h2>
            <p className="mt-2 text-gray-500">
              Discover your favourite sweet collections.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <div
              key={cat}
              className="group cursor-pointer rounded-3xl border border-pink-100 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-4 text-5xl">
                {cat === 'Vegan'
                  ? '🌱'
                  : cat === 'Halal'
                  ? '⭐'
                  : cat === 'Sour Sweets'
                  ? '🍋'
                  : cat === 'Retro'
                  ? '🎉'
                  : cat === 'Chocolate'
                  ? '🍫'
                  : '🇺🇸'}
              </div>
              <div className="font-bold">{cat}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-black">Best Sellers</h2>
              <p className="mt-2 text-gray-500">
                Customer favourites everyone loves.
              </p>
            </div>

            <button className="rounded-full bg-pink-100 px-6 py-3 font-semibold text-pink-700 hover:bg-pink-200">
              View All
            </button>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <div
                key={item.name}
                className="group overflow-hidden rounded-[32px] bg-pink-50 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <div className="mb-2 text-xl font-bold">{item.name}</div>
                  <div className="mb-5 text-lg font-black text-pink-600">
                    {item.price}
                  </div>

                  <button className="w-full rounded-full bg-pink-600 py-3 font-bold text-white transition hover:bg-pink-700">
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 rounded-[40px] bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 p-10 md:grid-cols-2 md:p-16">
          <div>
            <div className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-pink-600">
              CUSTOM BUILDER
            </div>

            <h2 className="mb-6 text-5xl font-black leading-tight">
              Create Your Own Pick & Mix Bag
            </h2>

            <p className="mb-8 text-lg text-gray-700">
              Choose your bag size, select your favourite sweets, and build the
              perfect candy mix.
            </p>

            <button className="rounded-full bg-black px-8 py-4 text-lg font-bold text-white transition hover:scale-105">
              Start Building
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white p-6 shadow-xl">
              <div className="mb-3 text-4xl">🍭</div>
              <div className="text-2xl font-black">100+</div>
              <div className="text-gray-500">Sweet Choices</div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-xl">
              <div className="mb-3 text-4xl">⚡</div>
              <div className="text-2xl font-black">Next Day</div>
              <div className="text-gray-500">UK Delivery</div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-xl">
              <div className="mb-3 text-4xl">⭐</div>
              <div className="text-2xl font-black">4.9/5</div>
              <div className="text-gray-500">Customer Rating</div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-xl">
              <div className="mb-3 text-4xl">🎁</div>
              <div className="text-2xl font-black">Gift Ready</div>
              <div className="text-gray-500">Packaging</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-pink-600 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-5xl font-black">
            Get 15% Off Your First Order
          </h2>

          <p className="mb-10 text-lg text-pink-100">
            Join our sweet club for exclusive offers, drops and viral candy.
          </p>

          <div className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-full border-0 px-6 py-4 text-black outline-none"
            />

            <button className="rounded-full bg-black px-8 py-4 font-bold text-white transition hover:scale-105">
              Join Now
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-black py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="mb-4 text-3xl font-black text-pink-400">
              SweetRush
            </div>
            <p className="text-gray-400">
              Premium online pick & mix sweets delivered across the UK.
            </p>
          </div>

          <div>
            <div className="mb-4 font-bold">Shop</div>
            <div className="space-y-2 text-gray-400">
              <div>All Sweets</div>
              <div>Vegan</div>
              <div>Retro</div>
              <div>American Candy</div>
            </div>
          </div>

          <div>
            <div className="mb-4 font-bold">Company</div>
            <div className="space-y-2 text-gray-400">
              <div>About</div>
              <div>Delivery</div>
              <div>Rewards</div>
              <div>Contact</div>
            </div>
          </div>

          <div>
            <div className="mb-4 font-bold">Follow Us</div>
            <div className="space-y-2 text-gray-400">
              <div>TikTok</div>
              <div>Instagram</div>
              <div>Facebook</div>
              <div>YouTube</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
