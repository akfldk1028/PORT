import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="grid intro intro--yellow intro--mobile_default-color intro--column-fill intro--intro-columns_2">
        <div className="intro__link">
          <span className="block mt-4 mb-[136px]" />
        </div>
      </div>

      <div className="flex-1 flex flex-wrap [&>*]:basis-full">
        {/* Hero + Intro */}
        <section className="home-workfield-previews">
          <div className="grid workfield-preview workfield-preview--intro">
            <div className="workfield-preview__intro-headline">
              <h2 className="text-[32px] font-bold leading-tight">
                To Solve the Problems of Community
              </h2>
            </div>

            <div className="workfield-preview__intro-text block">
              <p className="text-sm font-light leading-7">
                I graduated with a degree in architecture, but my vision and goals go beyond
                architecture, seeking a greater purpose in life. My ultimate objective is to address
                social issues and achieve sustainable development. This mindset has provided me with
                new challenges and opportunities, as well as an increased interest in various
                technologies.
              </p>
              <p className="text-sm font-light leading-7 mt-4">
                This interest has significantly impacted not only architectural projects but also
                development projects. Through these projects, I have been able to deepen my
                understanding and interest in various technologies and innovations. Based on this, I
                aim to focus not only on architecture but also on creating social value.
              </p>
            </div>

            <div className="workfield-preview__intro-placeholder" />

            <div className="workfield-preview__side">
              <div className="workfield-preview__title">
                <h3 className="text-[30px] font-bold leading-[30px]">Architecture</h3>
              </div>
              <div className="workfield-preview__info block">
                <p className="text-sm font-light leading-7 mt-4 mb-4">
                  After graduating from Daegu Catholic University, I have had work experiences at ANU
                  Design Group and SSP Architects. Although these two companies differed greatly in
                  size and organizational culture, these differences allowed me to gain experience in
                  various processes and design stages.
                </p>
              </div>
            </div>

            <div className="workfield-preview__image-wrapper">
              <Image
                className="workfield-preview__image"
                src="/projects/gdl/2.png"
                alt="Architecture"
                width={980}
                height={700}
              />
            </div>
          </div>

          <div className="grid workfield-preview">
            <div className="workfield-preview__side">
              <h3 className="text-[30px] font-bold leading-[30px]">Development</h3>
              <div className="workfield-preview__info block">
                <p className="text-sm font-light leading-7 mt-4 mb-4">
                  I have developed my skills quickly and embarked on new challenges by creating
                  products called Pianissimo and Architect Korea, and founding a startup. After
                  receiving education in big data and AI at Pohang University of Science and
                  Technology, I participated in a related project and won second place.
                </p>
              </div>
            </div>
            <Image
              className="workfield-preview__image"
              src="/projects/pianissimo/09.png"
              alt="Development"
              width={980}
              height={700}
            />
          </div>
        </section>

        {/* Research Section */}
        <section className="grid home-page-preview home-page-preview--expertise">
          <div className="home-page-preview__title">
            <h2 className="text-[40px] font-bold leading-[46px] text-black">Research</h2>
          </div>
          <Image
            className="home-page-preview__image"
            src="/projects/main/1.png"
            alt="Research"
            width={980}
            height={700}
          />
          <div className="home-page-preview__content my-auto">
            <div className="home-page-preview__text block">
              <p className="text-sm font-light leading-7 my-12 text-center mx-auto">
                To address the issues of an aging population and declining birth rates leading to the
                disappearance of rural areas in South Korea, Seoul National University proposed a
                competition called &ldquo;强小都市&rdquo;. With my interest in the Fourth Industrial Revolution
                technologies and architectural knowledge, I achieved second place, which provided an
                opportunity for further research.
              </p>
            </div>
          </div>
        </section>

        {/* Follow-Up Study Section */}
        <section className="grid home-news-previews">
          <div className="home-news-previews__content">
            <div className="home-news-previews__title">
              <h2 className="text-[40px] font-bold leading-[46px]">Follow-Up Study</h2>
            </div>
            <div className="home-news-previews__text t--delta block">
              <p className="text-sm font-light leading-7 mt-4 mb-4">
                Just as the development of CAD programs changed the direction of architecture, I
                believe that advancements in Fourth Industrial Revolution technologies can
                revolutionize the traditional architectural design process. Currently, I am exploring
                ways to integrate generative design using Grasshopper and the popular generative AI
                into architectural design.
              </p>
            </div>
          </div>
          <div className="home-news-previews__news-preview news-preview">
            <Image className="news-preview__image" src="/projects/main/2.png" alt="" width={480} height={340} />
          </div>
          <div className="home-news-previews__news-preview news-preview">
            <Image className="news-preview__image" src="/projects/main/4.png" alt="" width={480} height={340} />
          </div>
        </section>

        {/* Contact Section */}
        <section className="grid home-page-preview home-page-preview--about">
          <div className="home-page-preview__title">
            <h2 className="text-[30px] font-bold leading-[30px] text-white">Contact</h2>
          </div>
          <Image
            className="home-page-preview__image"
            src="/projects/gba/1.png"
            alt="Contact"
            width={980}
            height={700}
          />
          <div className="home-page-preview__content">
            <div className="home-page-preview__text block t--delta">
              <p className="text-lg leading-6 mt-4 mb-4">By.&nbsp;&nbsp;</p>
            </div>
            <Link
              href="/contact"
              className="inline-block px-6 py-3 border border-white text-white text-sm uppercase tracking-wider no-underline hover:bg-white hover:text-[#0b172c] transition-colors"
            >
              Dong Hyeon Kim
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
