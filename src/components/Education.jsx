import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "B.E. Computer Science Engineering",
      institution: "E.G.S. Pillay Engineering College",
      location: "Nagapattinam",
      duration: "2023 – Present",
      score: "CGPA: 8.2",
      icon: <GraduationCap size={24} className="text-accent-purple" />
    },
    {
      degree: "HSC (12th Standard)",
      institution: "G.S.P.J Adharsh Matriculation Hr. Sec. School",
      location: "Nagapattinam",
      duration: "2023",
      score: "69.70%",
      icon: <GraduationCap size={24} className="text-accent-blue" />
    },
    {
      degree: "SSLC (10th Standard)",
      institution: "G.S.P.J Adharsh Matriculation Hr. Sec. School",
      location: "Nagapattinam",
      duration: "2021",
      score: "All Pass (COVID-19)",
      icon: <GraduationCap size={24} className="text-accent-pink" />
    }
  ];

  return (
    <section id="education" className="py-24 bg-card/30 border-y border-white/5 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-pink/10 rounded-full blur-[120px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-accent-blue/10 rounded-full blur-[100px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
            My <span className="text-gradient">Timeline</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-purple to-accent-blue mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-purple via-accent-blue to-accent-pink opacity-20"></div>

          <div className="space-y-12 relative">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
              >
                {/* Connector Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 glass rounded-full items-center justify-center border border-white/10 z-10 shadow-[0_0_15px_rgba(155,81,224,0.3)]">
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-[calc(50%-3rem)] pl-10 md:pl-0 ${index % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'
                  }`}>
                  <div className="glass p-6 rounded-2xl border border-white/5 hover:border-white/10 hover:shadow-lg hover:shadow-accent-purple/5 transition-all relative overflow-hidden group">

                    {/* Background glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/0 to-transparent group-hover:from-accent-purple/5 transition-all duration-500"></div>

                    <div className={`flex items-center gap-2 mb-3 text-accent-blue text-sm font-medium ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <Calendar size={16} /> <span>{item.duration}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 font-outfit">{item.degree}</h3>

                    <div className={`flex items-start md:items-center gap-4 text-gray-400 text-sm mb-4 flex-col md:flex-row ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="flex items-center gap-1"><GraduationCap size={14} /> {item.institution}</span>
                      <span className="flex items-center gap-1 hidden md:flex">&bull;</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {item.location}</span>
                    </div>

                    <div className={`inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white font-medium text-sm`}>
                      {item.score}
                    </div>

                    {/* Mobile icon for small screens */}
                    <div className="md:hidden absolute -left-3 top-8 w-6 h-6 rounded-full bg-accent-purple shadow-[0_0_10px_#9b51e0]"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
