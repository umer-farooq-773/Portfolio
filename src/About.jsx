import React from "react";
import Nav from "./Nav";
import hero from "./assets/hero.png";
import laravel from "./assets/Laravel.png";
import html from "./assets/HTML5.png";
import css from "./assets/CSS3.png";
import tailwind from "./assets/Tailwind CSS.png";
import bootstrap from "./assets/Bootstrap.png";
import js from "./assets/JavaScript.png";
import react from "./assets/React.png";
import postman from "./assets/Postman.png";
import php from "./assets/PHP.png";
import mysql from "./assets/MySQL.png";
import github from "./assets/GitHub.png";
import { TypeAnimation } from "react-type-animation";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Stepper from "@mui/joy/Stepper";
import Step, { stepClasses } from "@mui/joy/Step";
import StepIndicator, { stepIndicatorClasses } from "@mui/joy/StepIndicator";
import Typography, { typographyClasses } from "@mui/joy/Typography";
import InfoIcon from "@mui/icons-material/Info";
import CodeIcon from "@mui/icons-material/Code";
import ExplicitIcon from "@mui/icons-material/Explicit";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
function About() {
  const settings = {
    dots: false, // Disable dots
    arrows: false, // Disable navigation arrows
    infinite: true, // Loop continuously
    slidesToShow: 10, // Number of slides visible at once on large screens
    slidesToScroll: 1, // Number of slides scrolled at a time
    autoplay: true, // Enable autoplay
    speed: 2000, // Duration of transition between slides (slow and constant)
    autoplaySpeed: 0, // Autoplay delay (smooth flow)
    cssEase: "linear", // Constant speed easing
    responsive: [
      {
        breakpoint: 1024, // Large screens
        settings: {
          slidesToShow: 6, // Show 6 slides
        },
      },
      {
        breakpoint: 768, // Tablets
        settings: {
          slidesToShow: 4, // Show 4 slides
        },
      },
      {
        breakpoint: 480, // Mobile
        settings: {
          slidesToShow: 2, // Show 2 slides
        },
      },
    ],
  };

  return (
    <>
      <Nav />

      <div className="bg-gray-900 w-full min-h-screen">
        <div className="text-center mb-5">
          <h3 className="text-3xl sm:text-4xl leading-normal font-extrabold tracking-tight text-white">
            About
            <span className="text-fuchsia-700">&nbsp;Us</span>
          </h3>
        </div>

        <div
          className="relative flex justify-center items-center"
          data-aos="fade-up"
          data-aos-once="true"
        >
          {/* Glow Effect Container */}
          <div className="relative glow-2 animate-glow2 rounded-full w-[20rem] h-[20rem] sm:w-[24rem] sm:h-[24rem] md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem] xl:w-[36rem] xl:h-[36rem]">
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              style={{
                filter:
                  "drop-shadow(0 0 10px #C026D3) drop-shadow(0 0 50px #C026D3)",
              }}
            >
              <path
                fill="#C026D3"
                d="M65.6,-21.2C74.7,6.8,64.8,41.2,41.7,58.1C18.7,75,-17.6,74.5,-40.6,57.4C-63.6,40.3,-73.5,6.6,-64.5,-21.2C-55.6,-49,-27.8,-70.9,0.2,-71C28.2,-71.1,56.4,-49.3,65.6,-21.2Z"
                transform="translate(100 100)"
              />
            </svg>
          </div>

          {/* Hero Image */}
          <div className="absolute inset-0 flex justify-center items-center z-10">
            <img
              src={hero}
              alt="Hero"
              className="w-[10rem] h-auto sm:w-[12rem] md:w-[18rem] lg:w-[14rem] mb-4 xl:w-[16rem] object-contain"
            />
          </div>
        </div>

        <div className="w-auto bg-dark-900">
          <p className="text-center text-white font-medium text-2xl">
            <TypeAnimation
              sequence={[
                "Full Stack",
                1000,
                "Full Stack React Laravel",
                1000,
                "Full Stack React Laravel Developer",
                1000,
                "API Developer",
                1000,
              ]}
              wrapper="span"
              speed={60}
              style={{ display: "inline-block" }}
              repeat={Infinity}
            />
          </p>

          <p className="pr-20 pl-20 pt-4 text-wrap text-justify text-sm text-white lg:text-left xl:text-left leading-relaxed capitalize">
            I am a highly skilled Full-Stack Developer with expertise in React
            for frontend development and Laravel for backend solutions. With
            [insert your years of experience] years of industry experience, I
            have successfully designed, developed, and deployed scalable web
            applications, combining interactive and responsive user interfaces
            with efficient server-side logic. My proficiency includes building
            robust APIs, integrating databases, and ensuring seamless
            communication between frontend and backend systems. I excel in
            delivering clean, maintainable code and am committed to creating
            user-focused applications that meet business goals." Feel free to
            adjust based on your years of experience or specific achievements!
            😊
          </p>
          <br />
        </div>

        <div className="text-center mb-20 mt-20">
          <h3 className="text-3xl sm:text-4xl leading-normal font-extrabold tracking-tight text-white">
            Ski
            <span className="text-fuchsia-700">&nbsp;lls</span>
          </h3>
        </div>

        {/* <div className="max-w-screen"> */}
        <div
          className="slider-container"
          data-aos="fade-right"
          data-aos-once="true"
        >
          <Slider {...settings}>
            {[
              html,
              css,
              tailwind,
              bootstrap,
              js,
              react,
              php,
              laravel,
              mysql,
              github,
            ].map((icon, index) => (
              <div
                key={index}
                className="flex items-center justify-center bg-fuchsia-700 w-10 h-20 shadow-lg rounded-lg  transform hover:scale-105 transition-transform duration-300 shadow-fuchsia-900 glow "
              >
                <img
                  src={icon}
                  alt={`Icon ${index + 1}`}
                  className="w-16 h-16 m-auto p-2 mt-2"
                />
              </div>
            ))}
          </Slider>
        </div>
        {/* </div> */}

        {/* Educcation */}

        <div className="text-center mb-20 mt-20">
          <h3 className="text-3xl sm:text-4xl leading-normal font-extrabold tracking-tight text-white">
            Port
            <span className="text-fuchsia-700">&nbsp;folio</span>
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 sm:grid-cols-1 md:grid-cols-1 xl:grid-cols-2 m-10 justify-center items-center gap-12">
          <div data-aos="fade-right" data-aos-once="true">
            <Stepper
              orientation="vertical"
              sx={(theme) => ({
                "--Stepper-verticalGap": "2.5rem",
                "--StepIndicator-size": "2.5rem",
                "--Step-gap": "1rem",
                "--Step-connectorInset": "0.5rem",
                "--Step-connectorRadius": "1rem",
                "--Step-connectorThickness": "4px",
                "--joy-palette-success-solidBg":
                  "var(--joy-palette-success-400)",
                [`& .${stepClasses.completed}`]: {
                  "&::after": { bgcolor: "primary.solidBg" },
                },
                [`& .${stepClasses.active}`]: {
                  [`& .${stepIndicatorClasses.root}`]: {
                    border: "4px solid",
                    borderColor: "#fff",
                    boxShadow: `0 0 0 1px ${theme.vars.palette.primary[500]}`,
                  },
                },
                [`& .${stepClasses.disabled} *`]: {
                  color: "neutral.softDisabledColor",
                },
                [`& .${typographyClasses["title-sm"]}`]: {
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  fontSize: "10px",
                  color: "white",
                },
              })}
            >
              <Step
                completed
                indicator={
                  <StepIndicator variant="solid" color="primary">
                    <InfoIcon className="text-white" />
                  </StepIndicator>
                }
              >
                <div className="text-white text-sm w-auto lg:h-46 xl:h-40 border border-fuchsia-700 capatilize rounded-sm p-4 shadow-lg shadow-fuchsia-900 glow-4 animate-pulse">
                  {/* <Typography level="title-sm" className="text-white">Step 1</Typography> */}
                  <p className="text-white ">Personal Information</p>
                  <p>
                    Muhammad Umer Farooq, a dedicated Software Engineer based in
                    I-11/1, has a strong academic background with a Bachelor's
                    degree in Full Stack Development from Riphah International
                    University. He specializes in modern web technologies,
                    particularly React for front-end development and Laravel for
                    back-end solutions, showcasing his expertise in building
                    comprehensive and efficient software applications.
                  </p>
                </div>
              </Step>
              <Step
                completed
                indicator={
                  <StepIndicator variant="solid" color="primary">
                    <CodeIcon />
                  </StepIndicator>
                }
              >
                <div className="text-white text-sm border w-auto lg:h-46 xl:h-40 border-fuchsia-700 capatilize rounded-sm p-4 shadow-lg shadow-fuchsia-900 glow-4 animate-pulse">
                  {/* <Typography level="title-sm" className="text-white">Step 1</Typography> */}
                  <p className="text-white ">Technical Skills</p>
                  <p>
                    The technical skills include expertise in front-end web
                    development using HTML, CSS, JavaScript, Tailwind CSS,
                    Bootstrap, and React.js. Back-end development is focused on
                    PHP and Laravel, with experience in creating RESTful APIs.
                    Database management skills involve MySQL, and API
                    integration and testing are handled using Postman.
                    Additionally, version control tools are mentioned for
                    maintaining code quality and collaboration.
                  </p>
                </div>
              </Step>
            </Stepper>
          </div>

          {/* Div Two */}

          <div data-aos="fade-left" data-aos-once="true">
          <Stepper
            orientation="vertical"
            sx={(theme) => ({
              "--Stepper-verticalGap": "2.5rem",
              "--StepIndicator-size": "2.5rem",
              "--Step-gap": "1rem",
              "--Step-connectorInset": "0.5rem",
              "--Step-connectorRadius": "1rem",
              "--Step-connectorThickness": "4px",
              "--joy-palette-success-solidBg": "var(--joy-palette-success-400)",
              [`& .${stepClasses.completed}`]: {
                "&::after": { bgcolor: "primary.solidBg" },
              },
              [`& .${stepClasses.active}`]: {
                [`& .${stepIndicatorClasses.root}`]: {
                  border: "4px solid",
                  borderColor: "#fff",
                  boxShadow: `0 0 0 1px ${theme.vars.palette.primary[500]}`,
                },
              },
              [`& .${stepClasses.disabled} *`]: {
                color: "neutral.softDisabledColor",
              },
              [`& .${typographyClasses["title-sm"]}`]: {
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontSize: "10px",
              },
            })}
          >
            <Step
              completed
              indicator={
                <StepIndicator variant="solid" color="primary">
                  <ExplicitIcon />
                </StepIndicator>
              }
            >
              <div className="text-white text-sm border w-auto lg:h-46 xl:h-40  border-fuchsia-700 capatilize rounded-sm p-4 shadow-lg shadow-fuchsia-900 glow-4 animate-pulse">
                {/* <Typography level="title-sm" className="text-white">Step 1</Typography> */}
                <p className="text-white">Professional Experience</p>
                <p>
                  At Jantrah Tech, where I worked as a Laravel Backend Developer
                  for six months, I focused on backend development using PHP and
                  Laravel, including building RESTful APIs. I contributed to
                  several projects, including the development and maintenance of
                  a Dental System for managing clinic operations, backend
                  components for a Logistics Management System, and backend
                  development for a Water Management System.
                </p>
              </div>
            </Step>
            <Step
              completed
              indicator={
                <StepIndicator variant="solid" color="primary">
                  <AccountTreeIcon />
                </StepIndicator>
              }
            >
              <div className="text-white text-sm border w-auto lg:h-46 xl:h-40 sm:h-56 border-fuchsia-700 capatilize rounded-sm p-4 shadow-lg shadow-fuchsia-900 glow-4 animate-pulse">
                {/* <Typography level="title-sm" className="text-white">Step 1</Typography> */}
                <p className="text-white">University Final Year Project</p>
                <p>
                  The "Coach Selector" is a final year project designed to
                  manage interactions between players and coaches. Key features
                  include player and coach record management, secure
                  authentication via OTP, coach schedule booking, player
                  performance tracking with a scoreboard view, and a portal for
                  daily player details and stats. The system aims to streamline
                  the management and interaction processes within sports teams.
                </p>
              </div>
            </Step>
          </Stepper>
          </div>

          {/* Div Two */}
        </div>

        {/* Educcation */}
        <br />
        <br />
        <br />
      </div>
    </>
  );
}

export default About;
