import profilePic from "../profile.jpg"; // <-- replace with actual path to your uploaded image

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-between relative px-6 md:px-20"
    >
      {/* Left - Your text content */}
      <div className="text-center md:text-left max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-tight">
          Hi, I'm Roushan
        </h1>
        <p className="text-gray-400 text-lg mb-8">
          Hi, I'm Roushan Kumar Tiwari, a passionate developer who loves building user-friendly web and mobile applications. I'm currently pursuing my MCA at SRM University, after completing my BCA at BIT Mesra. I enjoy working with technologies like JavaScript, React.js, Node.js, and the MERN stack, and have built projects like an E-Commerce platform and a team collaboration app.
        </p>
        <div className="flex justify-center md:justify-start space-x-4">
          <a
            href="#projects"
            className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
          >
            View Contacts
          </a>
        </div>
      </div>

      {/* Right - Profile Picture */}
      <div className="hidden md:flex justify-center md:justify-end md:w-1/2">
        <img
          src={profilePic}
          alt="Roushan Kumar Tiwari"
          className="w-72 h-72 rounded-full object-cover border-4 border-blue-500 shadow-lg"
        />
      </div>
    </section>
  );
};
