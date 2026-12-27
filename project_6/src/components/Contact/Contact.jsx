export default function Contact() {
  return (
    <main className="min-h-[558px] bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-700">
            Get in touch
          </p>
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Contact us
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            Have a question or a project in mind? Send us a message and we will
            get back to you.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-xl bg-white shadow-lg md:grid-cols-5">
          <section className="bg-red-800 p-8 text-white md:col-span-2 md:p-10">
            <h2 className="text-2xl font-bold">Contact information</h2>
            <p className="mt-3 text-red-100">
              Reach out using the details below or send a message.
            </p>

            <div className="mt-10 space-y-7">
              <div>
                <p className="text-sm font-bold uppercase text-red-200">Email</p>
                <a
                  href="mailto:hello@example.com"
                  className="mt-1 block break-all hover:text-red-200"
                >
                  hello@example.com
                </a>
              </div>
              <div>
                <p className="text-sm font-bold uppercase text-red-200">Phone</p>
                <a href="tel:+1234567890" className="mt-1 block hover:text-red-200">
                  +1 234 567 890
                </a>
              </div>
              <div>
                <p className="text-sm font-bold uppercase text-red-200">Address</p>
                <p className="mt-1">123 Main Street, Your City</p>
              </div>
            </div>
          </section>

          <form className="p-8 md:col-span-3 md:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-gray-700">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-gray-700">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100"
                />
              </label>
            </div>

            <label className="mt-6 block">
              <span className="mb-2 block text-sm font-semibold text-gray-700">
                Subject
              </span>
              <input
                type="text"
                name="subject"
                placeholder="How can we help?"
                className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100"
              />
            </label>

            <label className="mt-6 block">
              <span className="mb-2 block text-sm font-semibold text-gray-700">
                Message
              </span>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                className="w-full resize-y rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100"
              />
            </label>

            <button
              type="submit"
              className="mt-6 rounded-md bg-red-800 px-6 py-3 font-bold text-white transition-colors hover:bg-red-900"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
