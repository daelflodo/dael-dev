import { stack } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-grid">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-cyan text-sm font-semibold tracking-widest uppercase mb-2">Stack</p>
          <h2 className="text-4xl font-extrabold text-white">
            Tecnologías &amp; <span className="text-cyan">Habilidades</span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-cyan to-transparent mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
          {stack.map((group, idx) => (
            <div
              key={group.category}
              className={`rounded-2xl border border-cyan/10 bg-white/[0.03] p-6 hover:border-cyan/30 hover:shadow-card transition-all duration-300 ${
                idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <i className={`${group.icon} text-cyan text-lg`} />
                </div>
                <h3 className="font-bold text-white text-sm">{group.category}</h3>
              </div>

              {group.technologies.length > 0 && (
                <ul className="flex flex-wrap gap-2 mb-5">
                  {group.technologies.map((tech) => (
                    <li key={tech.name} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-cyan/10 bg-white/[0.04] text-xs text-white/80">
                      {/* Fondo claro para que los logos oscuros se vean */}
                      <span className="w-6 h-6 rounded bg-white/90 flex items-center justify-center">
                        <img src={tech.icon} alt="" className="w-4 h-4" loading="lazy" />
                      </span>
                      {tech.name}
                    </li>
                  ))}
                </ul>
              )}

              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-white/60">
                    <i className="fa-solid fa-angle-right text-cyan mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
