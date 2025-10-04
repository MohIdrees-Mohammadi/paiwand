export default function DonateSection() {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-white py-20">
      <section className="max-w-screen-xl mx-auto p-6  ">
        {/* Hero Image with Overlay */}
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          <img
            src="/donate.jpg"
            alt="Happy children"
            className="w-full h-64 object-cover brightness-75 blur-[2px]" // 👈 added blur
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-white text-6xl font-extrabold drop-shadow-lg">
              Donate or Buy
            </h1>
          </div>
        </div>



        {/* Donate Now Button */}
        <div className="mt-6 bg-white p-6 border-l-4 border-r-4 border-blue-400 rounded-lg  flex flex-col md:flex-row items-center md:justify-between">
          <a
            href="#"
            className="text-blue-600 text-lg font-bold hover:underline mb-4 md:mb-0"
          >
            Donate Now
          </a>
          <p className="text-gray-700 text-center md:text-left">
            Donate now to join us in making a difference—your support means
            everything!
          </p>
        </div>

        {/* Fundraising and Donations Info */}
        <section className="mt-10 bg-gradient-to-r from-blue-700 to-blue-900 text-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-6 border-b border-blue-400 pb-2">
            Fundraising and Donations
          </h2>
          <p className="mb-4 leading-relaxed">
            Many of the people we help have faced trauma in their home country and
            experienced difficult journeys to get here. This is well documented in
            the media. What people don’t see is how hard the journey continues to
            be for people when they arrive in a new country. Some need lots of
            extra support to help build a new life here.
          </p>
          <p className="mb-4 leading-relaxed">
            Any donation you can make will help us to provide vital services like
            helping people to find accommodation, immigration support, and help
            them access welfare. It will also help us to support more young people
            with education and enrichment activities to improve their prospects and
            wellbeing. Please call our team on{' '}
            <a
              href="tel:02089058770"
              className="underline font-semibold"
            >
              020 8905 8770
            </a>{' '}
            if you’d like to chat about ideas and events to raise money for Paiwand.
          </p>
        </section>

        {/* Payment Methods */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Cheques */}
          <div className="bg-white p-6 rounded-lg  border-1 border-l-blue-400">
            <h3 className="text-xl font-semibold mb-4 text-blue-700">Cheques</h3>
            <p className="mb-2 font-semibold">Please send cheques to the following address:</p>
            <address className="not-italic text-gray-700 leading-relaxed">
              11 High Street, Groundfloor<br />
              Edgware, Harrow<br />
              <br />
              Ground Floor,<br />
              11 High Street,<br />
              Edgware,<br />
              HA8 7EE,<br />
              London
            </address>
          </div>

          {/* Bank Transfer */}
          <div className="bg-white p-6 rounded-lg  border-1 border-l-blue-400">
            <h3 className="text-xl font-semibold mb-4 text-blue-700">Bank Transfer</h3>
            <p className="mb-2 font-semibold">
              Please transfer donations over £100 using the following details:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li><strong>Account Number</strong> – 91518100</li>
              <li><strong>Sort Code</strong> – 40-20-16</li>
              <li><strong>Account Name</strong> – Afghan Association Paiwand</li>
            </ul>
          </div>
        </section>
      </section>
    </div>
  );
}
