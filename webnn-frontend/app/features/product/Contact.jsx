const ContactComponent = () => {
  return (
    <>
      <div className="max-h-screen max-w-2/3 m-auto">
        <div className="w-full bg-gray-100 mt-40 rounded-xl shadow-lg">
          <div className="text-center text-2xl text-secondary font-bold pt-8">
            <h1>Get in Touch</h1>
          </div>
          <div className="flex items-center">
            <form className="w-2/3 flex flex-col gap-4 py-10 px-8">
              <input
                type="text"
                name="name"
                value={""}
                onChange={() => {}}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Full Name"
              />
              <input
                type="text"
                value={""}
                name="email"
                onChange={() => {}}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Email"
              />
              <input
                type="text"
                value={""}
                name="subject"
                onChange={() => {}}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Subject"
              />
              <textarea
                rows={10}
                value={""}
                name="message"
                onChange={() => {}}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Message ...."
              />
            </form>
            <div className="my-8 mx-8">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7066.595582552092!2d85.33917174702363!3d27.677189556048678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19f2804a02bf%3A0x85468199859b2d8d!2sKoteshwor%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1774186338048!5m2!1sen!2snp"
                width="600"
                height="450"
                // style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactComponent;
