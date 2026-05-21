export default function AboutPage() {
  const skills = [
    'Integrated Marketing Communications',
    'Campaign Strategy',
    'Client Management',
    'Project Coordination',
    'Creative Direction',
    'Report Writing',
    'Team Leadership',
    'Media Planning',
  ];

  const team = [
    { name: 'Ombati Orina', role: 'Account Manager', id: 'F109/8448/2025', contact: '0708 444 373' },
    { name: 'John Wainaina', role: 'Market Research Analyst', id: '—', contact: '—' },
    { name: 'Samuel Maina', role: 'Media Planner', id: '—', contact: '—' },
    { name: 'Evelyne Wanjiku', role: 'Finance & Budget Officer', id: 'F109S/21810/2025', contact: '0796 304 833' },
    { name: 'Evelyn Kanini', role: 'Copywriter & Content Strategist', id: '—', contact: '—' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center fade-up">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4 font-medium">
              Developer & Account Manager
            </p>
            <h1
              className="text-5xl md:text-6xl font-black leading-none mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ombati
              <br />
              <span className="gold-shimmer">Orina</span>
            </h1>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              I built this platform as part of the Africa's Creative Pulse campaign project
              for the Department of Creative Arts, Theatre, Film and Media Studies at Kenyatta University.
              The brief was straightforward — create a space where the team's work can be seen, accessed,
              and assessed. So that is what this is.
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Beyond the tech, my role in the campaign is Account Manager. That means I carry
              responsibility for how this whole project comes together — keeping the team on track,
              managing deadlines, and making sure what we present to the client reflects the quality
              of work we put in behind the scenes.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="bg-[#141418] border border-white/5 rounded-xl px-4 py-3">
                <p className="text-xs text-white/30 mb-1">Student ID</p>
                <p className="text-sm font-semibold text-white">F109/8448/2025</p>
              </div>
              <div className="bg-[#141418] border border-white/5 rounded-xl px-4 py-3">
                <p className="text-xs text-white/30 mb-1">Contact</p>
                <p className="text-sm font-semibold text-white">0708 444 373</p>
              </div>
              <div className="bg-[#141418] border border-white/5 rounded-xl px-4 py-3">
                <p className="text-xs text-white/30 mb-1">Institution</p>
                <p className="text-sm font-semibold text-white">Kenyatta University</p>
              </div>
            </div>
          </div>

          {/* Avatar placeholder */}
          <div className="flex justify-center">
            <div className="relative">
              <div
                className="w-64 h-64 md:w-80 md:h-80 rounded-3xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #D4A017 0%, #C1440E 50%, #1E1E24 100%)',
                }}
              >
                <span
                  className="text-8xl font-black text-black/30"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  OO
                </span>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#D4A017] text-black text-xs font-bold px-4 py-2 rounded-xl">
                Account Manager
              </div>
            </div>
          </div>
        </div>

        {/* About the project */}
        <div className="bg-[#141418] border border-white/5 rounded-3xl p-8 mb-10 fade-up stagger-1">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4 font-medium">
            About the Campaign
          </p>
          <h2
            className="text-2xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Africa's Creative Pulse
          </h2>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            This platform supports the Africa's Creative Pulse campaign — a six-month advertising
            initiative running from July to December 2026. The campaign was developed by Creative
            Pulse Advertising Agency on behalf of the Department of Creative Arts, Theatre, Film
            and Media Studies at Kenyatta University.
          </p>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            The goal is simple: increase student enrolment, build the department's visibility,
            and position Kenyatta University as the leading creative institution in East Africa.
            Every piece of content you find on this platform — the scripts, the visuals, the
            audio — was produced toward that goal.
          </p>
          <p className="text-white/50 text-sm leading-relaxed">
            The campaign targets prospective students aged 17–22, parents and guardians who
            influence course decisions, and young professionals considering a return to formal
            creative education. It runs across television, radio, social media, print, and
            on-campus activations, with a total budget of KES 2,850,000.
          </p>
        </div>

        {/* Skills */}
        <div className="mb-10 fade-up stagger-2">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-5 font-medium">
            My Focus Areas
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-[#141418] border border-white/5 rounded-full text-sm text-white/60 hover:border-[#D4A017]/30 hover:text-white/80 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Full team */}
        <div className="fade-up stagger-3">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-6 font-medium">
            The Full Team
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {team.map((member, i) => (
              <div
                key={i}
                className={`bg-[#141418] border rounded-2xl p-5 transition-colors ${
                  member.name === 'Ombati Orina'
                    ? 'border-[#D4A017]/30 bg-[#D4A017]/5'
                    : 'border-white/5'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-black shrink-0"
                    style={{ background: 'linear-gradient(135deg, #D4A017, #C1440E)' }}
                  >
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{member.name}</p>
                    {member.name === 'Ombati Orina' && (
                      <span className="text-xs text-[#D4A017]">Developer</span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-white/40 mb-1">{member.role}</p>
                {member.id !== '—' && (
                  <p className="text-xs text-white/20">{member.id}</p>
                )}
                {member.contact !== '—' && (
                  <p className="text-xs text-white/20">{member.contact}</p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
