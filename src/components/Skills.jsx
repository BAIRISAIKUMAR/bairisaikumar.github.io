import { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';

const Skills = () => {
  const [selectedGroup, setSelectedGroup] = useState('All');

  const visibleGroups =
    selectedGroup === 'All'
      ? resumeData.skills
      : resumeData.skills.filter((g) => g.group === selectedGroup);

  return (
    <section id="skills" className="section">
      <div className="section__head">
        <span className="eyebrow">Toolbox</span>
        <h2>Technologies I use every day.</h2>
        <p>Filter by area to inspect the languages, frameworks, and tools in my stack.</p>
      </div>

      <div className="skills-filter" role="tablist" aria-label="Skill category filter">
        {['All', ...resumeData.skills.map((g) => g.group)].map((name) => (
          <button
            key={name}
            type="button"
            role="tab"
            aria-selected={selectedGroup === name}
            className={selectedGroup === name ? 'is-active' : ''}
            onClick={() => setSelectedGroup(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <motion.div
        className="skills"
        layout
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        {visibleGroups.map((group) => (
          <div className="skills__group" key={group.group}>
            <h4>{group.group}</h4>
            <p className="skills__note">{group.note}</p>
            <div className="chips">
              {group.items.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
