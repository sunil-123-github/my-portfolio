"use client"
import Image from "next/image";



export default function Home() {
  return (
    <>

      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between h-15">

            {/* Logo */}
            <div>
              <h1 className="text-2xl font-bold tracking-wide text-gray-900 dark:text-white">
                Sunil <span className="text-indigo-600">Kumbhar</span>
              </h1>
            </div>

            {/* Navigation */}
            <ul className="hidden md:flex items-center gap-10 text-gray-700 dark:text-gray-300 font-medium">
              {/* <li>
                <a
                  href="#home"
                  className="hover:text-indigo-600 transition duration-300"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-indigo-600 transition duration-300"
                >
                  About
                </a>
              </li> */}

              <li>
                <a
                  href="#projects"
                  className="hover:text-indigo-600 transition duration-300"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#blogs"
                  className="hover:text-indigo-600 transition duration-300"
                >
                  Blogs
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-indigo-600 transition duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>

            {/* Resume Button */}


          </div>
        </div>
      </nav>




      <section className="relative overflow-hidden bg-white dark:bg-gray-950">

        <div className="absolute inset-0 -z-10">
          <div className="absolute left-20 top-20 h-72 w-72 animate-pulse rounded-full bg-indigo-500/20 blur-3xl"></div>
          <div className="absolute right-20 bottom-10 h-72 w-72 animate-pulse rounded-full bg-cyan-400/20 blur-3xl"></div>
        </div>

        <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6 lg:px-12">
          <div className="grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-2">


            <div>

              <span className="inline-block mt-3 rounded-full border border-indigo-500/30 bg-indigo-100 px-2 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                👋 Software Engineer
              </span>


              <h1 className="mt-8 text-5xl font-extrabold leading-tight text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
                I build{" "}
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                  amazing digital products
                </span>
                <br />
                with clean engineering.
              </h1>
            </div>

            <div className="flex justify-center">
              <div className="max-w-md">

                {/* Profile Image */}
                <div className="mb-6 flex justify-center">
                  <img
                    src="/myphoto.jpg"
                    alt="Profile"
                    className="h-40 w-40 rounded-full object-cover border-2 border-indigo-600"
                  />
                </div>

                <p className="text-lg leading-8 text-gray-600 dark:text-gray-400">
                  Hi, I'm{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Sunil Kumbhar
                  </span>
                  , a Software Engineer passionate about building scalable,
                  high-performance web applications and solving real-world engineering
                  challenges.
                </p>

                <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
                  I enjoy working across the full stack, designing clean architectures,
                  optimizing performance, and transforming ideas into reliable products
                  that deliver real value.
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>


      <section
        id="projects"
        className="bg-gray-50 py-24 dark:bg-gray-900"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <div className="mb-16 text-center">
            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
              My Work
            </span>

            <h2 className="mt-6 text-4xl font-bold text-gray-900 dark:text-white">
              Featured Projects
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
              A collection of projects I've designed and developed, focusing on
              performance, scalability, and user experience.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
              <img
                src="/app-development.png"
                alt="Task Management App"
                className="h-36 w-full object-contain transition duration-500 group-hover:scale-105"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Task Management App
                </h3>

                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  A full-stack productivity application with authentication, real-time
                  updates, dashboards, and role-based access.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    React
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    Node.js
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    Express
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    MongoDB
                  </span>
                </div>

                <div className="mt-6 flex gap-4">
                  <a
                    href="#"
                    className="rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700"
                  >
                    Live Demo
                  </a>

                  <a
                    href="#"
                    className="rounded-lg border border-gray-300 px-5 py-2 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700 dark:text-white"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
              <img
                src="/app-development.png"
                alt="E-Commerce Platform"
                className="h-36 w-full object-contain transition duration-500 group-hover:scale-105"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  E-Commerce Platform
                </h3>

                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  A modern shopping platform featuring secure authentication, payment
                  integration, product management, and responsive design.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    React
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    Tailwind
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    Node.js
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    MongoDB
                  </span>
                </div>

                <div className="mt-6 flex gap-4">
                  <a
                    href="#"
                    className="rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700"
                  >
                    Live Demo
                  </a>

                  <a
                    href="#"
                    className="rounded-lg border border-gray-300 px-5 py-2 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700 dark:text-white"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
              <img
                src="/app-development.png"
                alt="Portfolio Website"
                className="h-36 w-full object-contain transition duration-500 group-hover:scale-105"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Portfolio Website
                </h3>

                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  A modern developer portfolio showcasing projects, skills, smooth
                  animations, dark mode, and a responsive user experience.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    React
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    Tailwind CSS
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    Framer Motion
                  </span>
                </div>

                <div className="mt-6 flex gap-4">
                  <a
                    href="#"
                    className="rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700"
                  >
                    Live Demo
                  </a>

                  <a
                    href="#"
                    className="rounded-lg border border-gray-300 px-5 py-2 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700 dark:text-white"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section
        id="blogs"
        className="bg-white py-24 dark:bg-gray-950"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          {/* Heading */}
          <div className="mb-16 text-center">
            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
              Knowledge Sharing
            </span>

            <h2 className="mt-6 text-4xl font-bold text-gray-900 dark:text-white">
              Tech Blogs
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
              I enjoy writing about software engineering, backend development,
              system design, DevOps, cloud technologies, and lessons learned while
              building real-world applications.
            </p>
          </div>

          {/* Blog Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {/* Blog Card */}
            <article className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">

              <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                React
              </span>

              <h3 className="mt-5 text-2xl font-bold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white">
                Optimizing React Applications for Better Performance
              </h3>

              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Learn practical techniques to improve rendering performance,
                reduce unnecessary re-renders, and build scalable React apps.
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  8 min read
                </span>

                <a
                  href="#"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Read More →
                </a>
              </div>
            </article>

            {/* Blog Card */}
            <article className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700 dark:bg-green-900/30 dark:text-green-300">
                Node.js
              </span>

              <h3 className="mt-5 text-2xl font-bold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white">
                Building Secure REST APIs with Express.js
              </h3>

              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Explore authentication, authorization, validation, logging,
                and best practices for production-ready APIs.
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  10 min read
                </span>

                <a
                  href="#"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Read More →
                </a>
              </div>
            </article>

            {/* Blog Card */}
            <article className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">

              <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-medium text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300">
                System Design
              </span>

              <h3 className="mt-5 text-2xl font-bold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white">
                Scaling Web Applications from 100 to 1 Million Users
              </h3>

              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Understand caching, load balancing, databases, queues,
                microservices, and cloud deployment strategies.
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  12 min read
                </span>

                <a
                  href="#"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Read More →
                </a>
              </div>
            </article>

          </div>

          {/* View All Button */}
          <div className="mt-16 text-center">
            <a
              href="/blogs"
              className="inline-flex items-center rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-lg"
            >
              View All Blogs →
            </a>
          </div>

        </div>
      </section>

      <section
        id="contact"
        className="bg-gray-50 py-24 dark:bg-gray-900"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          {/* Heading */}
          <div className="text-center">
            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
              Get In Touch
            </span>

            <h2 className="mt-6 text-4xl font-bold text-gray-900 dark:text-white">
              Let's Build Something Amazing
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              I'm always interested in discussing new opportunities, innovative
              products, open-source projects, or simply connecting with fellow
              developers.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Email */}
            <a
              href="mailto:kumbharsunil457@gmail.com"
              className="group rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800"
            >
              {/* <Mail className="mb-4 text-indigo-600" size={32} /> */}

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Email
              </h3>

              <p className="mt-2 text-gray-600 dark:text-gray-400">
                kumbharsunil457@gmail.com
              </p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/sunil-123-github"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800"
            >
              {/* <Github className="mb-4 text-indigo-600" size={32} /> */}

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                GitHub
              </h3>

              <p className="mt-2 flex items-center gap-2 text-gray-600 dark:text-gray-400">
                https://github.com/sunil-123-github
                {/* <ExternalLink size={16} /> */}
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800"
            >
              {/* <Linkedin className="mb-4 text-indigo-600" size={32} /> */}

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                LinkedIn
              </h3>

              <p className="mt-2 flex items-center gap-2 text-gray-600 dark:text-gray-400">
                https://www.linkedin.com/in/sunil-kumbhar-227740181/
                {/* <ExternalLink size={16} /> */}
              </p>
            </a>

            {/* Phone */}
            <a
              href="tel:+917028678450"
              className="group rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800"
            >
              {/* <Phone className="mb-4 text-indigo-600" size={32} /> */}

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Phone
              </h3>

              <p className="mt-2 text-gray-600 dark:text-gray-400">
                +91 7028678450
              </p>
            </a>

            {/* Location */}
            <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-gray-800">
              {/* <MapPin className="mb-4 text-indigo-600" size={32} /> */}

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Location
              </h3>

              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Maharastra, India
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-col justify-center rounded-2xl bg-indigo-600 p-8 text-white shadow-lg">
              <h3 className="text-2xl font-bold">
                Have an idea?
              </h3>

              <p className="mt-3 text-indigo-100">
                Whether it's a freelance project, a full-time opportunity,
                or an open-source collaboration, I'd love to hear from you.
              </p>

              <a
                href="mailto:kumbharsunil457@gmail.com"
                className="mt-6 inline-flex w-fit rounded-xl bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-gray-100"
              >
                Send Me an Email
              </a>
            </div>

          </div>
        </div>
      </section>



      <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <div className="grid gap-10 md:grid-cols-3">

            {/* Left */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Sunil <span className="text-indigo-600">Kumbhar</span>
              </h2>

              <p className="mt-4 max-w-sm text-gray-600 dark:text-gray-400">
                Software Engineer passionate about building scalable web
                applications, solving real-world problems, and creating products
                that make an impact.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Quick Links
              </h3>

              <ul className="mt-4 space-y-3 text-gray-600 dark:text-gray-400">

                <li>
                  <a href="#projects" className="hover:text-indigo-600 transition">
                    Projects
                  </a>
                </li>

                <li>
                  <a href="#blogs" className="hover:text-indigo-600 transition">
                    Blogs
                  </a>
                </li>

                <li>
                  <a href="#contact" className="hover:text-indigo-600 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Connect
              </h3>

              <div className="mt-5 flex gap-4">




                <a
                  href="https://github.com/sunil-123-github"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700"
                >
                  <Image
                    src="/github.png"
                    alt="GitHub"
                    width={24}
                    height={24}
                  />
                </a>

                <a
                  href="https://www.linkedin.com/in/sunil-kumbhar-227740181/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700"
                >
                  <img
                    src="/linkedin.png"
                    alt="LinkedIn"
                    className="h-6 w-6 object-contain"
                  />
                </a>

                <a
                  href="https://www.instagram.com/sunil_kumbhar_9633/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700"
                >
                  <img
                    src="/instagram.png"
                    alt="Instagram"
                    className="h-6 w-6 object-contain"
                  />
                </a>



                <a
                  href="mailto:kumbharsunil457@gmail.com"
                  className="flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700"
                >
                  <img
                    src="/gmail.png"
                    alt="Gmail"
                    className="h-6 w-6 object-contain"
                  />
                </a>

              </div>
            </div>

          </div>

          {/* Bottom */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 text-sm text-gray-500 dark:border-gray-800 md:flex-row">

            <p>
              © {new Date().getFullYear()} Sunil Kumbhar. All rights reserved.
            </p>

            <p>
              Built with <span className="font-semibold">React</span> ⚛️ &
              <span className="font-semibold"> Tailwind CSS</span> 💙
            </p>

            {/* <button
              href="#"
               onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 rounded-lg border px-4 py-2 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700"
            >
              Back to Top
             
            </button> */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 cursor-pointer rounded-lg border px-4 py-2 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-gray-700"
            >
              Back to Top

            </button>

          </div>

        </div>
      </footer>

    </>
  );
}
