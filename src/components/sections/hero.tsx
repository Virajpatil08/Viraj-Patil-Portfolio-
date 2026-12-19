import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Phone } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiFacebook, SiGithub, SiGmail, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  Hi, I am
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      aria-label="Viraj Patil"
                      className={cn(
                        "-ml-[6px] leading-none text-transparent text-slate-800 text-left",
                        "font-bold text-7xl md:text-6xl lg:text-7xl xl:text-8xl",
                        "cursor-default text-edge-outline font-display "
                      )}
                    >
                      <span>Viraj</span>
                      <br className="md:block hiidden" />
                      <span>Patil</span>
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    theres something waiting for you in devtools
                  </TooltipContent>
                </Tooltip>
              </Blur>
              {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  {config.tagline}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link
                href={config.resume}
                target="_blank"
                className="flex-1"
              >
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={24} />
                    <p>Download Resume</p>
                  </Button>
                </Box>
              </Link>
              <div className="md:self-start grid w-full max-w-[608px] grid-cols-4 gap-2 sm:grid-cols-7">
                  <Link href={`mailto:${config.email}`} className="cursor-can-hover" aria-label={`Email ${config.author}`}>
                    <Button variant={"outline"} className="h-11 w-full" aria-label="Email Viraj">
                      <SiGmail size={22} />
                    </Button>
                  </Link>
                  <Link href={`tel:+91${config.phone}`} className="cursor-can-hover" aria-label={`Call ${config.phoneDisplay}`}>
                    <Button variant={"outline"} className="h-11 w-full" aria-label={`Call ${config.phoneDisplay}`}>
                      <Phone size={20} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.github}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"} className="h-11 w-full" aria-label="GitHub">
                      <SiGithub size={24} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"} className="h-11 w-full" aria-label="LinkedIn">
                      <SiLinkedin size={24} />
                    </Button>
                  </Link>
                  <Link href={config.social.instagram} target="_blank" className="cursor-can-hover" aria-label="Instagram">
                    <Button variant={"outline"} className="h-11 w-full" aria-label="Instagram"><SiInstagram size={22} /></Button>
                  </Link>
                  <Link href={config.social.facebook} target="_blank" className="cursor-can-hover" aria-label="Facebook">
                    <Button variant={"outline"} className="h-11 w-full" aria-label="Facebook"><SiFacebook size={22} /></Button>
                  </Link>
                  <Link href={config.social.twitter} target="_blank" className="cursor-can-hover" aria-label="Twitter">
                    <Button variant={"outline"} className="h-11 w-full" aria-label="Twitter"><SiX size={22} /></Button>
                  </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
