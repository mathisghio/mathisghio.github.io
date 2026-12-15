import { Timeline } from '@/components/ui/timeline'
import { useInView } from '@/hooks/useInView'
import { SectionHeader } from '@/components/SectionHeader'

/*
 * imgShadow  — pour les images sans zoom (objectPosition seul suffit)
 * imgZoomWrap — div wrapper pour les images zoomées (overflow:hidden requis
 *               pour que le scale ne déborde pas hors du cadre)
 * imgZoomInner — classe de l'img à l'intérieur du wrapper zoom
 */
const SHADOW = 'shadow-[0_0_24px_rgba(34,42,53,0.06),_0_1px_1px_rgba(0,0,0,0.05),_0_0_0_1px_rgba(34,42,53,0.04),_0_0_4px_rgba(34,42,53,0.08),_0_16px_68px_rgba(47,48,55,0.05),_0_1px_0_rgba(255,255,255,0.1)_inset]'
const imgShadow  = `rounded-sm object-cover h-20 md:h-44 lg:h-60 w-full ${SHADOW}`
const imgZoomWrap  = `rounded-sm overflow-hidden h-20 md:h-44 lg:h-60 w-full ${SHADOW}`
const imgZoomInner = 'w-full h-full object-cover'

const timelineData = [
  {
    title: '2007–17',
    content: (
      <div>
        <p className="font-body text-xs md:text-sm font-normal mb-4" style={{ color: 'rgba(241,245,249,0.75)' }}>
          I started competing internationally at age 7 in Optimist class.<br />
          Registered on France's High Level Athlete list since 2017,<br />
          I built my foundations at AVCR, where I developed a passion for watersports and won my first world title <br />
          in the Bic Techno 293 Junior class, a defining step in my career.
        </p>
        <div className="mb-4 md:mb-8">
          {['International competition from age 7', 'French High level Athlete list (2017)', 'AVCR club windsurfing training'].map((item, i) => (
            <div key={i} className="flex gap-2 items-center text-xs md:text-sm mb-1" style={{ color: 'rgba(148,163,184,0.85)' }}>
              <span style={{ color: '#0EA5E9' }}>✦</span> {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">

          {/* Cadrage tiers supérieur — montre le haut de la voile / skipper */}
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/optimist_sailing_oxryfl.jpg"
            alt="Optimist picture"
            className={`${imgShadow} career-pos-optimist`}
            loading="lazy"
          />

          {/* Zoom 1.3× — centré vers le haut pour montrer le visage */}
          <div className={imgZoomWrap}>
            <img
              src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/windsurfing_start_ahixiw.jpg"
              alt="Beginning windsurfing"
              className={`${imgZoomInner} career-img-windsurf career-dsk-zoom-2`}
              loading="lazy"
              style={{ transform: 'scale(1.6)' }}
            />
          </div>

          {/* Pas de style particulier */}
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/IMG_3214_Original_q7rood.jpg"
            alt="Funboard frontloop"
            className={imgShadow}
            loading="lazy"
          />

          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/Junior_World_Champion_vl4ald.jpg"
            alt="1st World Title windsurfing"
            className={imgShadow}
            loading="lazy"
            style={{ objectPosition: 'center 45%' }}
          />

        </div>
      </div>
    ),
  },
  {
    title: '2018–21',
    content: (
      <div>
        <p className="font-body text-xs md:text-sm font-normal mb-4" style={{ color: 'rgba(241,245,249,0.75)' }}>
          I launched my Olympic windsurfing campaign in 2018 on the RS:X, winning the French national title<br />
          and finishing in the top 10 at Youth World and European Championships.<br />
          As the discipline shifted to the iQFoil, I competed at the highest junior level:<br />
          Vice European Champion, runner-up at the International Games, and third at the U21 Europeans.<br />
          Alongside my iQFoil career, I started wingfoiling purely for fun.<br />
          Drawn to the rising competitive scene, I eventually made the switch, won the national title,<br />
          and claimed my first GWA World Cup victory.
        </p>
        <div className="mb-4 md:mb-8">
          {['🥇 French National Champion RS:X', '🥈 U19 Vice European Champion in IQFoil', 'Second place at the U19 IQFoil International Games', '🥇 French National Wingfoil Champion', 'First place at GWA World Cup'].map((item, i) => (
            <div key={i} className="flex gap-2 items-center text-xs md:text-sm mb-1" style={{ color: 'rgba(148,163,184,0.85)' }}>
              <span style={{ color: '#0EA5E9' }}>✦</span> {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">

  <div className={imgZoomWrap}>
  <img
    src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/DSC06512_Original_zwialh.jpg"
    alt="RS:X windsurfing jump"
    className={`${imgZoomInner} career-dsk-zoom-1 career-pos-rsx`}
    loading="lazy"
    style={{
      transform: 'scale(1.2)',
      transformOrigin: '20% 7%',
    }}
  />
</div>

          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/IMG_3046_2030_n9a5eq.jpg"
            alt="IQFoil jibe"
            className={imgShadow}
            loading="lazy"
          />

          {/* Cadrage haut — montre le visage */}
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/Wing_beginnings_gxn5xh.jpg"
            alt="Wingfoil beginnings"
            className={`${imgShadow} career-pos-wing-begin`}
            loading="lazy"
          />

          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/podium_national_jexlqb.avif"
            alt="Wingfoil first national win"
            className={`${imgShadow} career-img-podium-nat`}
            loading="lazy"
          />

        </div>
      </div>
    ),
  },
  {
    title: '2022',
    content: (
      <div>
        <p className="font-body text-xs md:text-sm font-normal mb-4" style={{ color: 'rgba(241,245,249,0.75)' }}>
          My breakthrough season, where I won the Wingfoil Racing World Championship and the GWA Race European title,
          marking an important step in my progression.
        </p>
        <div className="mb-4 md:mb-8">
          {['🏆 Wingfoil Racing World Champion', '🥇 GWA Race European Champion', 'First place at GWA World Cup', 'First place at Wingfoil Racing World Cup'].map((item, i) => (
            <div key={i} className="flex gap-2 items-center text-xs md:text-sm mb-1 font-medium" style={{ color: 'rgba(14,165,233,0.9)' }}>
              {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">

          {/* Tiers supérieur — évite de couper la tête */}
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/1st_World_Title_hsk2f2.jpg"
            alt="Racing 2022"
            className={`${imgShadow} career-pos-1st-title`}
            loading="lazy"
          />

          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/1st_World_Title_podium_rokru0.jpg"
            alt="Podium 2022"
            className={`${imgShadow} career-pos-1st-podium`}
            loading="lazy"
          />

        </div>
      </div>
    ),
  },
  {
    title: '2023',
    content: (
      <div>
        <p className="font-body text-xs md:text-sm font-normal mb-4" style={{ color: 'rgba(241,245,249,0.75)' }}>
          I defended my Wingfoil Racing World title for a 2nd consecutive year and won the Formula Wing European Championship for the first time, along with four World Cup wins.
        </p>
        <div className="mb-4 md:mb-8">
          {['🏆 Wingfoil Racing World Champion — 2nd consecutive title', '🥇 Formula Wing European Champion — 2nd consecutive European title', 'First place at GWA World Cup', '3× First place at Wingfoil Racing World Cups', 'First place at Défi Wing Superstars'].map((item, i) => (
            <div key={i} className="flex gap-2 items-center text-xs md:text-sm mb-1 font-medium" style={{ color: 'rgba(14,165,233,0.9)' }}>
              {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">

          {/* Tiers inférieur — montre le bas de l'image */}
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/2nd_World_Title_a7dlok.jpg"
            alt="Racing 2023"
            className={imgShadow}
            loading="lazy"
            style={{ objectPosition: 'center bottom' }}   // bas → pieds
          />

          {/* Zoom 1.3× vers le haut */}
          <div className={imgZoomWrap}>
            <img
              src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/2nd_World_Title_Podium_vyonqq.jpg"
              alt="Podium 2023"
              className={`${imgZoomInner} career-dsk-zoom-2`}
              loading="lazy"
              style={{ transform: 'scale(1.5)', transformOrigin: 'center 29%', objectPosition: 'center 29%' }}
            />
          </div>

        </div>
      </div>
    ),
  },
  {
    title: '2024',
    content: (
      <div>
        <p className="font-body text-xs md:text-sm font-normal mb-4" style={{ color: 'rgba(241,245,249,0.75)' }}>
          A standout season defending my Wingfoil Racing World title for a 3rd consecutive year, earning a 3rd consecutive European title, and three additional World Cup victories.
        </p>
        <div className="mb-4 md:mb-8">
          {['🏆 Wingfoil Racing World Champion — 3rd consecutive title', '🥇 Formula Wing European Champion — 3rd consecutive European title', '3× First place at Wingfoil Racing World Cups', 'First place at Défi Wing', 'Start of the R&D partnership with Ozone'].map((item, i) => (
            <div key={i} className="flex gap-2 items-center text-xs md:text-sm mb-1 font-medium" style={{ color: 'rgba(14,165,233,0.9)' }}>
              {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">

          {/* Zoom léger 1.1× */}
          <div className={imgZoomWrap}>
            <img
              src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/3rd_World_Title_iqcsfh.jpg"
              alt="Podium 2024"
              className={`${imgZoomInner} career-dsk-zoom-0`}
              loading="lazy"
              style={{ transform: 'scale(1.1)', transformOrigin: 'center 25%' }}
            />
          </div>

          <div className={imgZoomWrap}>
            <img
              src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/3rd_World_Title_1_a8drpa.jpg"
              alt="Trophy 2024"
              className={`${imgZoomInner} career-img-3wt1 career-dsk-zoom-0`}
              loading="lazy"
              style={{ transform: 'scale(1.1)' }}
            />
          </div>

        </div>
      </div>
    ),
  },
  {
    title: '2025',
    content: (
      <div>
        <p className="font-body text-xs md:text-sm font-normal mb-3" style={{ color: 'rgba(241,245,249,0.75)' }}>
          My strongest season to date: a 4th consecutive Wingfoil Racing World title, a first-ever Formula Wing World Championship, and a 4th consecutive European title.
        </p>
        <p className="font-body text-xs md:text-sm font-normal mb-4" style={{ color: 'rgba(148,163,184,0.75)' }}>
          I'm incredibly grateful for what I've been able to achieve. Multiple years of dedication, hard work,
          and support from my team and sponsors made this possible.
        </p>
        <div className="mb-4 md:mb-8">
          {['🏆 Wingfoil Racing World Champion — 4th consecutive title', '🏆 Formula Wing World Champion', '🥇 Formula Wing European Champion — 4th consecutive European title', '2× First place at Wingfoil Racing World Cups', 'First place at Défi Wing'].map((item, i) => (
            <div key={i} className="flex gap-2 items-center text-xs md:text-sm mb-1 font-semibold" style={{ color: 'rgba(245,158,11,0.95)' }}>
              {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">

          {/* Zoom 1.2× */}
          <div className={imgZoomWrap}>
            <img
              src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/achievements-bg_ncunhu.jpg"
              alt="Champion 2025"
              className={`${imgZoomInner} career-dsk-zoom-1`}
              loading="lazy"
              style={{ transform: 'scale(1.2)', transformOrigin: 'center 20%' }}
            />
          </div>

          <div className={imgZoomWrap}>
            <img
              src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/podium-1_whf6pe.jpg"
              alt="Beach champion 2025"
              className={`${imgZoomInner} career-dsk-zoom-1`}
              loading="lazy"
              style={{ transform: 'scale(1.2)' }}
            />
          </div>

          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/4th_World_Title_podium_p8fzac.jpg"
            alt="Podium Jeri 2025"
            className={imgShadow}
            loading="lazy"
          />

          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/index-gallery-2_kvqi4k.jpg"
            alt="Podium Cagliari 2025"
            className={imgShadow}
            loading="lazy"
          />

        </div>
      </div>
    ),
  },
  {
    title: '2026',
    content: (
      <div>
        <p className="font-body text-xs md:text-sm font-normal mb-3" style={{ color: 'rgba(241,245,249,0.75)' }}>
          After four consecutive world titles, every rival on the circuit raced to beat me. I finished Vice World Champion,
          with six international podiums on three continents. Silver is not the goal, it is the fuel for 2027.
        </p>
        <p className="font-body text-xs md:text-sm font-normal mb-4" style={{ color: 'rgba(148,163,184,0.75)' }}>
          New equipment partners, a rebuilt program, one objective: take the title back.
        </p>
        <div className="mb-4 md:mb-8">
          {['🥈 Wingfoil Racing Vice World Champion — 5th consecutive season on the World podium', '🥈 Second place at the World Sailing Test Event — Gdynia', '🥉 4× Third place at IWSA World Cups — Hong Kong, Urla, Gizzeria, Jericoacoara'].map((item, i) => (
            <div key={i} className="flex gap-2 items-center text-xs md:text-sm mb-1 font-semibold" style={{ color: 'rgba(203,213,225,0.95)' }}>
              {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/vice%20world%20title.jpg"
            alt="Vice World Champion podium 2026"
            className={imgShadow}
            loading="lazy"
            style={{ objectPosition: 'center 25%' }}
          />
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/port%C3%A9%20podium.jpg"
            alt="Celebrating the 2026 World podium in Jericoacoara"
            className={imgShadow}
            loading="lazy"
            style={{ objectPosition: '40% 35%' }}
          />
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/action%202026.jpg"
            alt="Racing at the 2026 Wingfoil Racing World Cup in Jericoacoara"
            className={imgShadow}
            loading="lazy"
            style={{ objectPosition: '28% 30%' }}
          />
          <img
            src="https://pub-38428999559d41479eff9ecf488793a4.r2.dev/podium%20test%20event.jpg"
            alt="Podium at the World Sailing Test Event in Gdynia"
            className={`${imgShadow} md:object-contain`}
            loading="lazy"
            style={{ objectPosition: '45% 55%', background: '#0B0D14' }}
          />
        </div>
      </div>
    ),
  },
]

export function CareerSection() {
  const { ref: headerRef, inView } = useInView(0.05)

  return (
    <section
      id="career"
      className="section-edge-fade relative"
      style={{ background: '#08090E', isolation: 'isolate' }}
    >
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: [
            'radial-gradient(ellipse 80% 50% at 10% 20%, rgba(14,165,233,0.10) 0%, transparent 60%)',
            'radial-gradient(ellipse 60% 40% at 90% 80%, rgba(14,165,233,0.07) 0%, transparent 60%)',
            'radial-gradient(ellipse 100% 30% at 50% 50%, rgba(14,165,233,0.05) 0%, transparent 70%)',
          ].join(', '),
        }}
      />

      <div className="container relative z-10 pt-10 lg:pt-36" ref={headerRef}>
        <div
          className="mb-0 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <SectionHeader label="MY CAREER HISTORY" line1="MY JOURNEY" line2="TO THE TOP" className="mb-6" />
          <p className="font-body text-sm md:text-base max-w-sm" style={{ color: 'rgba(148,163,184,0.75)', lineHeight: 1.7 }}>
            From a young sailor on the French Riviera to 5× World Champion, my journey is defined by passion,
            dedication, and an insatiable drive to push wingfoil to its limits.
          </p>
        </div>
      </div>

      <div className="relative z-10">
        <Timeline data={timelineData} />
      </div>
    </section>
  )
}
