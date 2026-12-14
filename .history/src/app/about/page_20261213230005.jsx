import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function About() {
  return (
    <main className="bg-white text-black">
      <section className="mx-auto grid min-h-[calc(100vh-75px)] max-w-[1400px] grid-cols-1 items-center gap-12 px-6 py-12 md:px-12 lg:grid-cols-[minmax(280px,1fr)_minmax(0,1.4fr)] lg:gap-16 lg:px-20 lg:py-16">
        <aside className="mx-auto flex w-full max-w-[480px] flex-col items-center text-center">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-dark-grey">
            <Image
              src="/images/headshot.png"
              alt="Headshot of Liliana Mendez"
              fill
              priority
              sizes="(max-width: 639px) calc(100vw - 3rem), 480px"
              className="object-cover"
            />
          </div>
          <a
            href="mailto:lsmendez117@gmail.com"
            className="mt-6 w-3/4 rounded-full border-2 border-dark-grey bg-light-purple px-5 py-2 font-five text-2xl uppercase tracking-wide transition-colors hover:bg-dark-purple focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-grey"
          >
            Contact Me
          </a>
          <div className="mt-3 flex items-center justify-center gap-8 font-five text-xl">
            <span className="underline underline-offset-2">Resume</span>
            <a
              href="https://www.linkedin.com/in/liliana-mendez-7409372b2/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Liliana Mendez on LinkedIn"
              className="transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-grey"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://github.com/lime929"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Liliana Mendez on GitHub"
              className="transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-grey"
            >
              <FaGithub size={22} />
            </a>
          </div>
        </aside>

        <article className="mx-auto w-full max-w-[800px]">
          <h1 className="mb-3 font-one text-4xl uppercase leading-none tracking-wide sm:text-5xl">
            About Me
          </h1>
          <div className="space-y-5 font-five text-xl leading-[1.25] tracking-wide sm:text-2xl">
            <p>
              I'm a first-generation Latina studying Information Technology at
              DePaul University, with a minor in User Experience Design. I
              approach tech not only from the perspective of a programmer and
              web designer, but also as an artist. In addition to
              technology &amp; web design I have a passion for art in the form
              of film and music. Both taught me that good work is built for an
              audience. I see art, activism and technology as having something
              in common, because each can give a voice to groups or products
              that are often overlooked. That belief shapes my career goal of
              designing accessible, modern and inclusive digital products. These
              beliefs have made me want to pursue my passion for UX and
              front-end design in order to help the Internet become a more
              inclusive and accessible space.
            </p>
            <p>
              My college experience has prepared me to be a dependable teammate
              and leader. Working my way up from a member, to treasurer and
              eventually vice-president of a literary club, I learned skills
              that helped me manage a budget, fund guest speakers and events,
              and bring more people into the club. That role taught me to plan,
              communicate clearly and be accountable for other people's time and
              money. Earlier, through my Girl Scouts Gold Award, I led an
              animal-shelter adoptathon. I coordinated volunteers, handled
              outreach and logistics, and made adjustments on the spot to remove
              barriers to adoption. I also mentored younger students and guided
              classmates through scholarships and college applications.
              Employers can count on me to take initiative, listen first and
              follow through on tasks.
            </p>
            <p>
              I have a strong foundation in front-end development, including
              HTML, CSS, JavaScript, React, and Next.js. I also have experience
              with Figma for wireframing and prototyping. I enjoy learning new
              technologies and frameworks to stay up-to-date with the latest
              trends in web development and design. I am always looking for
              opportunities to improve my skills and contribute to meaningful
              projects. My portfolio shows how I turn these strengths into
              design that looks good and is easy to use. Each project is built
              around creating the best experience for the people who will use it
              while ensuring a coheasive adn creative style. When designing a
              website I always start by asking questions, observing how users
              interact with similar products, and testing my designs to make
              sure they solve existing issues. The projects in my portfolio show
              that I can combine visual style with clear structure and give
              people a smooth path to what they came for.
            </p>
            <p>Let's work to create something meaningful together!</p>
          </div>
        </article>
      </section>
    </main>
  );
}
