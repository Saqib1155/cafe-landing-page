import { motion } from 'framer-motion';

export default function About() {
  const values = [
    { title: 'Quality First', desc: 'We only source top 1% specialty grade beans.' },
    { title: 'Community', desc: 'A safe space for ritual, connection, and craft.' },
    { title: 'Sustainability', desc: '100% compostable packaging and ethical trading.' },
  ];

  return (
    <div className="pt-24 overflow-hidden">
      {/* Introduction */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1200&auto=format&fit=crop" 
              alt="Coffee Beans" 
              className="rounded-[4rem] h-[600px] w-full object-cover shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-brand-accent p-12 rounded-[3rem] hidden md:block text-brand-brown max-w-xs shadow-xl">
              <p className="font-serif italic text-xl">"Roasting isn't a science, it's an heirloom art passed through generations."</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-accent font-serif italic text-lg mb-6 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-8 leading-tight italic">
              From the Highlands to <br />
              <span className="not-italic font-bold">your morning cup.</span>
            </h1>
            <div className="space-y-6 text-brand-brown/70 leading-loose text-lg">
              <p>
                Founded in 2018, Aura Brew was born out of a desire to bring the meditative ritual of high-altitude coffee to the heart of the city. We spent three years traveling across Ethiopia, Colombia, and Vietnam to establish direct-trade relationships with farmers who share our obsession with quality.
              </p>
              <p>
                Every bag of beans we purchase contributes directly to education and infrastructure in our origin communities. To us, coffee is more than caffeine—it's a bridge between worlds.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-brown text-brand-beige py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Core Philosophy</h2>
            <div className="w-24 h-1 bg-brand-accent mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h4 className="text-brand-accent font-serif text-6xl italic mb-6">0{i+1}.</h4>
                <h3 className="text-2xl font-serif font-bold mb-4 text-white uppercase tracking-widest">{v.title}</h3>
                <p className="opacity-60 leading-relaxed text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Process Image */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto rounded-[4rem] overflow-hidden relative h-[500px]">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop" 
            alt="The Roast" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-brown/40 flex items-center justify-center">
            <div className="text-center text-white max-w-2xl px-6">
              <h2 className="text-4xl md:text-5xl font-serif italic mb-6">"Quiet luxury in every drop."</h2>
              <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center mx-auto cursor-pointer hover:bg-brand-accent hover:border-brand-accent transition-all duration-500">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
