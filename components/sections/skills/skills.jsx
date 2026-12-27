"use client";
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Heading from "@/components/ui/heading/heading"

const skills = [
  { src: '/assets/skills/bootstrap.png',                    alt: 'Bootstrap' },
  { src: '/assets/skills/png-transparent-material-ui-logo.png', alt: 'Material UI' },
  { src: '/assets/skills/Tailwind_CSS_Logo.svg.png',        alt: 'Tailwind CSS' },
  { src: '/assets/skills/SASS.png',                         alt: 'Sass' },
  { src: '/assets/skills/css.png',                          alt: 'CSS' },
  { src: '/assets/skills/html.png',                         alt: 'HTML' },
  { src: '/assets/skills/JS.png',                           alt: 'JavaScript' },
  { src: '/assets/skills/jquery.png',                       alt: 'jQuery' },
  { src: '/assets/skills/TS.png',                           alt: 'TypeScript' },
  { src: '/assets/skills/git.png',                          alt: 'Git' },
  { src: '/assets/skills/redux.svg',                        alt: 'Redux' },
  { src: '/assets/skills/react.png',                        alt: 'React' },
  { src: '/assets/skills/nextjs-black.svg',                        alt: 'Next.js' },
];

const imgClass = 'w-[100px] h-[100px] cursor-pointer outline-none select-none border-0';

const settings = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  draggable: true,
  touchMove: true,
  autoplay: true,
  autoplaySpeed: 2000,
  accessibility: true,
  arrows: false,
  centerMode: true,
  centerPadding: '50px',
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    { breakpoint: 768,  settings: { slidesToShow: 1, slidesToScroll: 1 } },
  ],
};

const Skills = () => {
  const  t  = useTranslations();

  return (
    <div className="slider w-full flex justify-center items-center flex-col gap-[20px] my-[50px] skills px-4">
          <Heading className="mb-[35px]">
            {t('skills')}
          </Heading>
      <div className="slide-container w-[90%] text-center max-w-[1200px]">
        <Slider {...settings}>
          {skills.map(({ src, alt }) => (
            <div key={alt}>
              <Image src={src} alt={alt} width={100} height={100} className={imgClass} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Skills;