import { getImgPath } from "@/utils/image";
import Image from "next/image";

const AboutMe = () => {
  return (
    <section>
      <div className="relative bg-softGray py-10 md:py-32">
        <div className="absolute top-0 w-full px-9">
          <Image
            src={getImgPath("/images/home/about-me/resume-bg-img.svg")}
            alt="resume-bg-img"
            width={1200}
            height={348}
            className="w-full"
          />
        </div>

        <div className="relative z-10">
          <div className="container">
            <div className="flex items-center justify-between gap-2 border-b border-black pb-7">
              <h2>About Me</h2>
              <p className="text-xl text-primary">( 01 )</p>
            </div>

            <div className="pt-10 xl:pt-16 flex gap-10 items-center justify-between">
              <div className="w-[303px] h-[440px] hidden lg:flex">
                <Image
                  src={getImgPath("/images/home/about-me/about-banner-img.svg")}
                  alt="about-banner"
                  width={303}
                  height={440}
                  className="w-full h-full"
                />
              </div>

              <div className="w-full lg:max-w-2xl flex-1">
               <p className="text-gray-800 leading-relaxed">
  I'm a <span className="text-red-900 font-bold">Computer Science graduate</span> from the 
  <span className="text-red-900 font-bold"> University of Engineering and Technology, Lahore</span>, 
  with a passion for building innovative digital solutions.
  <br /><br />
  My journey in tech spans across <span className="text-red-900 font-bold">full-stack development</span>, 
  <span className="text-red-900 font-bold"> cloud infrastructure</span>, and 
  <span className="text-red-900 font-bold"> artificial intelligence</span>. 
  I've had the privilege of working on diverse projects ranging from 
  <span className="text-red-900 font-bold"> mobile applications</span> to 
  <span className="text-red-900 font-bold"> enterprise systems</span>, gaining hands-on experience with 
  modern technologies and best practices.
  <br /><br />
  Beyond coding, I'm actively involved in the tech community, promoting 
  <span className="text-red-900 font-bold"> AI education</span> through 
  <span className="text-red-900 font-bold"> MLSA UET Lahore</span> and 
  <span className="text-red-900 font-bold"> GDG Lahore</span>, and inspiring the next generation of 
  developers as an <span className="text-red-900 font-bold">ACM</span> and 
  <span className="text-red-900 font-bold"> SOFTEC Ambassador</span>.
</p>

                <div className="grid grid-cols-3 py-10 xl:py-16 gap-5 border-b border-mistGray">
                  {[
                    { count: "2026", label: "Year of Graduation" },
                    { count: "10+", label: "Technologies" },
                    { count: "5+", label: "Project Completed" },
                  ].map((item, i) => (
                    <div key={i}>
                      <h3 style={{ color: '#7f1d1d', fontSize: '2rem', fontWeight: 'bold' }}>
                        {item.count}
                      </h3>
                      <p className="text-base md:text-lg text-black">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-8 xl:pt-14 flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex items-center gap-3.5">
                    <Image
                      src={getImgPath("/images/icon/lang-icon.svg")}
                      alt="lang-icon"
                      width={30}
                      height={30}
                    />
                    <p className="text-base xl:text-xl text-black">Language</p>
                  </div>
                  <div className="flex flex-wrap justify-center items-center gap-2.5">
                    {["English", "Urdu"].map((lang) => (
                      <p
                        key={lang}
                        className="bg-white py-2 md:py-3.5 px-4 md:px-5 w-fit rounded-full text-base xl:text-xl"
                      >
                        {lang}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
