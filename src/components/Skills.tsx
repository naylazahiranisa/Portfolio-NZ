"use client";

interface Skill {
  name: string;
  icon: string;
}

const skills: Skill[] = [
  { name: "Figma", icon: "https://img.icons8.com/color/100/figma--v1.png" },
  { name: "HTML", icon: "https://img.icons8.com/color/100/html-5.png" },
  { name: "CSS", icon: "https://img.icons8.com/color/100/css3.png" },
  { name: "JavaScript", icon: "https://img.icons8.com/color/100/javascript.png" },
  { name: "PHP", icon: "https://cdn.simpleicons.org/php" },
  { name: "C++", icon: "https://img.icons8.com/color/100/c-plus-plus-logo.png" },
  { name: "Python", icon: "https://img.icons8.com/color/100/python.png" },
  { name: "Scratch", icon: "https://cdn.simpleicons.org/scratch" },
  { name: "Notion", icon: "https://img.icons8.com/color/100/notion.png" },
  { name: "Ms. Office", icon: "https://img.icons8.com/color/100/microsoft-office-2019.png" },
  { name: "VS Code", icon: "https://img.icons8.com/color/100/visual-studio-code-2019.png" },
  { name: "Git", icon: "https://img.icons8.com/color/100/git.png" },
  { name: "MySQL", icon: "https://img.icons8.com/color/100/mysql-logo.png" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            What I know
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="gradient-text">Skills</span>
          </h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center gap-2 bg-gray-50 rounded-xl p-4 hover:bg-primary transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-10 h-10 object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
              />
              <p className="text-xs font-medium text-gray-600 group-hover:text-white transition-colors duration-300 text-center leading-tight">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
