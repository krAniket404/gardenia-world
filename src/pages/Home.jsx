import React, { useRef } from "react";
import "../App.css";
import heroImage from "../assets/hero-img.jpeg";
import pattern from "../assets/pattern.jpg";
import Button from "../components/Button";
import {
  PlayCircleFilled,
  UsergroupAddOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";
import CountBox from "../components/CountBox";

const counts = [
  { label: "Students", value: 500, color: "blue-primary" },
  { label: "Teachers", value: 50, color: "green-primary" },
  { label: "Classes", value: 20, color: "black" },
];

const specials = [
  {
    title: "Real-World Learning Opportunities",
    description:
      "Gardenia World School is incorporating real-world learning opportunities into its regular board curriculum. This approach enables students to connect with the real world and develop practical skills through field trips, constructions, cognitive celebrations, exhibitions, and more.",
    color: "text-blue-primary",
    borderColor: "before:bg-blue-primary",
  },
  {
    title: "Montessori-Powered Education",
    description:
      "The school follows the Montessori method, which focuses on individualized learning, hands-on activities, and collaborative play. This approach encourages children to learn at their own pace, fostering independence, creativity, and critical thinking.",
    color: "text-green-primary",
    borderColor: "before:bg-green-primary",
  },
  {
    title: "Holistic Development",
    description:
      "Gardenia World School prioritizes holistic development, offering a range of activities that cater to different interests and talents. Students can participate in sports, games, and extracurricular activities that promote physical, emotional, and social growth.",
    color: "text-black",
    borderColor: "before:bg-black",
  },
  {
    title: "Support for Individual Learning Pace",
    description:
      "The school recognizes that every child learns differently and at their own pace. Gardenia World School provides a supportive environment that accommodates different learning styles, ensuring that each student can reach their full potential.",
    color: "text-red-500",
    borderColor: "before:bg-red-500",
  },
  {
    title: "Intrinsic Happiness through Joy of Learning",
    description:
      "The school aims to make learning a joyful experience, promoting intrinsic happiness and motivation among students. By removing academic year restrictions, Gardenia World School allows students to engage with learning materials seamlessly.",
    color: "text-yellow-500",
    borderColor: "before:bg-yellow-500",
  },
  {
    title: "State-of-the-Art Facilities",
    description:
      "While specific facilities may vary, schools like Gardenia often feature modern infrastructure, including well-equipped classrooms, libraries, and playgrounds. However, it's best to confirm specific facilities with Gardenia World School directly.",
    color: "text-purple-500",
    borderColor: "before:bg-purple-500",
  },
  {
    title: "Experienced Faculty",
    description:
      "The school has a team of dedicated and experienced teachers who are passionate about providing quality education. They work closely with students to ensure they receive the support they need to excel academically and personally.",
    color: "text-orange-500",
    borderColor: "before:bg-orange-500",
  },
];

function Home() {
  const playButtonMotionRef = useRef(null);
  const playButtonRingRef = useRef(null);

  const handlePlayOverlayPointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const deltaX = event.clientX - (left + width / 2);
    const deltaY = event.clientY - (top + height / 2);
    const distance = Math.hypot(deltaX, deltaY);
    const maximumDistance = Math.hypot(width / 2, height / 2);
    const movementScale = distance === 0 ? 0 : Math.min(distance / maximumDistance, 1);
    const movementX = (deltaX / (distance || 1)) * 30 * movementScale;
    const movementY = (deltaY / (distance || 1)) * 30 * movementScale;

    playButtonMotionRef.current.style.transform = `translate3d(${movementX}px, ${movementY}px, 0)`;
    playButtonRingRef.current.style.transform = `translate3d(${movementX * 0.6}px, ${movementY * 0.6}px, 0)`;
  };

  const resetPlayOverlayPointer = () => {
    playButtonMotionRef.current.style.transform = "translate3d(0, 0, 0)";
    playButtonRingRef.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <>
      <div className="relative mt-30 lg:mt-0 lg:h-[80vh] xl:h-screen flex flex-col lg:flex-row items-center lg:justify-center container mx-auto gap-8 px-4 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-1 relative items-center text-center lg:text-left lg:items-start">
          <img
            src={pattern}
            alt="Dotted Background"
            className="object-cover absolute w-[250px] h-[250px] -z-10 top-0 left-0 -translate-x-1/4 -translate-y-1/2 hidden md:block"
          />
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold">
            Nurturing <span className="text-blue-primary">Minds</span>,<br />
            Shaping <span className="text-green-primary">Futures</span>.
          </h1>
          <p className="md:text-lg xl:text-xl">
            At Gardenia World School, we provide quality education for students
            from Play Group onwards, fostering academic excellence and holistic
            development in a nurturing environment.
          </p>
          <div className="flex gap-4 flex-col sm:flex-row">
            <Button variant="primary" icon={<UsergroupAddOutlined />} onClick={() => window.open("https://wa.me/+916200814842", "_blank")}>
              Enroll Now
            </Button>
            <Button
              variant="secondary"
              icon={<YoutubeOutlined />}
              onClick={() =>
                window.open(
                  "https://www.youtube.com/@Gardenia_World_School",
                  "_blank",
                )
              }
            >
              Explore on YouTube
            </Button>
          </div>
          <div className="lg:hidden w-full py-2">
            <marquee direction="reverse" className="italic text-lg">
              <span className="text-red-500 font-bold">Notice:</span> Within
              next 5 years students will pass CBSE class 10 from Gardenia World
              School.
            </marquee>
          </div>
        </div>
        <div className="md:flex-1">
          <img
            src={heroImage}
            alt="hero"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hidden lg:block absolute w-4/5 left-1/10 bottom-25 py-2 border-y border-dashed">
          <marquee direction="reverse" className="italic text-lg">
            <span className="text-red-500 font-bold">Notice:</span> Within next
            5 years students will pass CBSE class 10 from Gardenia World School.
          </marquee>
        </div>
      </div>
      <div className="relative mt-5 md:-mt-10 lg:-mt-20 grid grid-cols-2 md:grid-cols-3 w-3/4 lg:w-4/5 xl:w-1/2 mx-auto rounded-t-lg overflow-hidden">
        <CountBox count={20} label="Teachers" bg="bg-blue-primary" />
        <CountBox count={250} label="Students" bg="bg-green-primary" />
        <CountBox count={10} label="Classes" bg="bg-black" last="true" />
      </div>
      <div className="mt-20 py-16">
        <h2 className="text-4xl font-bold text-center">
          Why choose Gardenia World School?
        </h2>
        <p className="text-center mt-8 mb-16 px-4 lg:w-3/5 mx-auto">
          At Gardenia World School, we believe that education is not just about
          academics, but about developing social skills, discipline, and values.
          Our school prepares students to face the challenges of the world and
          life, while celebrating diversity and promoting inclusivity.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-16 px-4 lg:px-8 xl:px-8 container mx-auto">
          {specials.map((special, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg bg-white shadow-sm text-gray relative before:absolute before:h-1 before:w-full md:before:h-full md:before:w-1 ${special.borderColor} overflow-hidden before:left-0 before:top-0`}
            >
              <h3 className={`text-xl font-semibold mb-4 ${special.color}`}>
                {special.title}
              </h3>
              <p>{special.description}</p>
            </div>
          ))}
        </div>
      </div>
      <section className="px-4 py-16 lg:px-8">
        <div className="container relative mx-auto max-w-5xl overflow-hidden rounded-lg">
          <img
            src="/home-img.jpeg"
            alt="Gardenia World School"
            className="aspect-video w-full object-cover"
          />
          <a
            href="https://www.youtube.com/@Gardenia_World_School/"
            target="_blank"
            rel="noreferrer"
            aria-label="Play video on YouTube"
            onPointerMove={handlePlayOverlayPointerMove}
            onPointerLeave={resetPlayOverlayPointer}
            className="absolute inset-0 flex items-center justify-center bg-black/20 text-white transition-colors hover:bg-black/35 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-8px] focus-visible:outline-white"
          >
            <span ref={playButtonRingRef} className="play-button-ring" />
            <span ref={playButtonMotionRef} className="play-button-motion">
              <PlayCircleFilled className="text-6xl drop-shadow-lg transition-transform hover:scale-110" />
            </span>
          </a>
        </div>
      </section>
    </>
  );
}

export default Home;
