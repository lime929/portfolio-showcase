import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
export default function About() {
 return (<>

    <div className="">
        <div className="">
    <Image
        src="/images/headshot.png"
        alt="Headshot of Liliana Mendez"
        className=""
        width={375}
        height={500}
    />
        <a href="mailto:lsmendez117@gmail.com" className="">Contact Me</a>
        <a href="" className="">Resume</a>
        <a  href="https://www.linkedin.com/in/liliana-mendez-7409372b2/" target="_blank" rel="noopener noreferrer" className="">
        <FaLinkedin size={25}/>

        </a>
        </div>
        <div className="">
            <h2 className="text-xl font-one tracking-widest text-dark-grey sm:text-2xl lg:mr-9 lg:text-3xl">About Me</h2>
            <div className="text-xl font-five tracking-wide text-dark-grey xl:block">
            <p className="">
            I'm a first-generation Latina studying Information Technology at DePaul University, with a minor in User Experience Design. I approach tech not only from the perspective of a programmer and web designer, but also as an artist and advocate. In addition to technology & web design I have a passion for art in the form of film and music. Both taught me that good work is built for an audience. I see art, activism and technology as having something in common, because each can give a voice to groups or products that are often overlooked. That belief shapes my career goal of designing accessible, modern and inclusive digital products. These beliefs have made me want to pursue my passion for UX and front-end design in order to help the Internet become a more inclusive and accessible space.
            </p>
            <p className="">
            My college experience has prepared me to be a dependable teammate and leader. Working my way up from a member, to treasurer and eventually vice-president of a literary club, I learned skills that helped me manage a budget, fund guest speakers and events, and bring more people into the club. That role taught me to plan, communicate clearly and be accountable for other people's time and money. Earlier, through my Girl Scouts Gold Award, I led an animal-shelter adoptathon. I coordinated volunteers, handled outreach and logistics, and made adjustments on the spot to remove barriers to adoption. I also mentored younger students and guided classmates through scholarships and college applications. Employers can count on me to take initiative, listen first and follow through on tasks.
            </p>
            <p className="">
            I have a strong foundation in front-end development, including HTML, CSS, JavaScript, React, and Next.js. I also have experience with Figma for wireframing and prototyping. I enjoy learning new technologies and frameworks to stay up-to-date with the latest trends in web development and design. I am always looking for opportunities to improve my skills and contribute to meaningful projects. My portfolio shows how I turn these strengths into design that looks good and is easy to use. Each project is built around creating the best experience for the people who will use it while ensuring a coheasive adn creative style. When designing a website I always start by asking questions, observing how users interact with similar products, and testing my designs to make sure they solve existing issues. The projects in my portfolio show that I can combine visual style with clear structure and give people a smooth path to what they came for.
            </p>
            <p className="">Let's work to create something meaningful together!</p>
            </div>
        </div>
    </div>
</>)
};