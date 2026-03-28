import React from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, CheckCircle2 } from 'lucide-react';

const Achievements = () => {
  const certs = [
    { title: "Remote Sensing Principles & Applications", provider: "NPTEL", icon: <Award className="text-accent-pink" /> },
    { title: "Full-Stack Development", provider: "Simplilearn", icon: <Award className="text-accent-blue" /> },
    { title: "HTML & CSS", provider: "Sololearn", icon: <Award className="text-accent-purple" /> }
  ];

  const achievements = [
    "Presented papers on AI-based projects at inter-college symposiums",
    "Participated in multiple coding competitions and hackathons",
    "Consistently maintained an excellent academic record (8.6 CGPA)"
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-accent-purple/10 rounded-full blur-[100px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent-blue/10 rounded-full blur-[120px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Certifications */}
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
                Licenses & <span className="text-gradient">Certifications</span>
              </h2>
            </motion.div>

            <div className="space-y-4">
              {certs.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="glass p-6 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-white/[0.02] flex items-center justify-between gap-4 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-dark rounded-xl border border-white/5">
                      {cert.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white font-outfit">{cert.title}</h4>
                      <p className="text-sm text-gray-400">{cert.provider}</p>
                    </div>
                  </div>
                  <a href="#" className="hidden sm:inline-flex px-4 py-2 text-xs font-medium text-white/70 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-colors">
                    View
                  </a>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
                Key <span className="text-gradient">Achievements</span>
              </h2>
            </motion.div>

            <div className="glass p-8 rounded-3xl border border-white/5 h-full relative overflow-hidden">
               <div className="absolute top-0 right-0 w-40 h-40 bg-accent-purple/10 rounded-full blur-[50px] -z-10"></div>
              
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 flex-shrink-0">
                      <Medal className="text-accent-blue" size={24} />
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed">{achievement}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
               <div>
                 <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">Soft Skills</p>
                 <ul className="space-y-2">
                   {["Adaptive learner", "Team Leadership", "Problem Solving"].map((skill, i) => (
                     <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                       <CheckCircle2 size={14} className="text-accent-purple" /> {skill}
                     </li>
                   ))}
                 </ul>
               </div>
               <div>
                 <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">Interests</p>
                 <ul className="space-y-2">
                   {["Coding", "Gaming", "Exploring Tech"].map((hobby, i) => (
                     <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                       <CheckCircle2 size={14} className="text-accent-pink" /> {hobby}
                     </li>
                   ))}
                 </ul>
               </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;
