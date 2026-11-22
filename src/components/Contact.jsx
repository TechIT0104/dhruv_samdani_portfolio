import { motion } from 'framer-motion'
import { profile, socials } from '../data'
import { Section, Chapter, Ship, Compass, slam } from './ui'
import { GitHubIcon, LinkedInIcon, CodeIcon, MailIcon, CodeforcesIcon, CodeChefIcon } from './icons'

export default function Contact() {
  return (
    <Section id="denden">
      <Chapter no="09" sea="Laugh Tale" kicker="The Final Island" title="Get in Touch" color="blood" />

      <motion.div {...slam()} className="panel relative overflow-hidden p-8 text-center md:p-14">
        <Compass className="pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 opacity-[0.08]" />

        {/* the ship arrives */}
        <motion.div
          initial={{ x: -260, opacity: 0, rotate: -6 }}
          whileInView={{ x: 0, opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60, damping: 14, delay: 0.2 }}
          className="mx-auto mb-4 w-24"
          aria-hidden="true"
        >
          <div className="animate-rock">
            <Ship className="w-full" />
          </div>
        </motion.div>

        <div className="relative mx-auto mb-8 inline-block max-w-2xl rounded-2xl border-[3px] border-ink bg-cream px-6 py-4 shadow-comic">
          <p className="font-bangers text-2xl uppercase tracking-wide text-ink sm:text-3xl">
            Every voyage needs a crew. Got a role to fill or a problem worth solving?
          </p>
          <span className="absolute -bottom-3 left-10 h-5 w-5 rotate-45 border-b-[3px] border-r-[3px] border-ink bg-cream" />
        </div>

        <p className="mx-auto mb-8 max-w-xl text-lg font-medium text-ink/80">
          I'm open to 6-month internships and full-time software and ML roles, graduating May 2027. Let's set sail.
        </p>

        <a href={`mailto:${profile.email}`} className="btn-comic mx-auto max-w-full break-all bg-blood text-base text-white sm:text-lg">
          <MailIcon width={20} height={20} /> {profile.email}
        </a>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 font-wanted text-sm uppercase tracking-wider text-ink/70 sm:flex-row sm:gap-8">
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="hover:text-ink">
            {profile.phone}
          </a>
          <span>{profile.location}</span>
        </div>

        <motion.div
          initial="hide"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {[
            [socials.github, GitHubIcon, 'GitHub'],
            [socials.linkedin, LinkedInIcon, 'LinkedIn'],
            [socials.leetcode, CodeIcon, 'LeetCode'],
            [socials.codeforces, CodeforcesIcon, 'Codeforces'],
            [socials.codechef, CodeChefIcon, 'CodeChef'],
            [`mailto:${profile.email}`, MailIcon, 'Email'],
          ].map(([href, Icon, label]) => (
            <motion.a
              key={label}
              variants={{ hide: { opacity: 0, y: 16, scale: 0.6 }, show: { opacity: 1, y: 0, scale: 1 } }}
              whileHover={{ y: -4, rotate: -8 }}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="boing grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink bg-cream text-ink shadow-comic transition-colors hover:bg-pow hover:text-coal"
            >
              <Icon width={20} height={20} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  )
}
