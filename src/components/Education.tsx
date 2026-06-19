export default function Education() {
  const education = [
    {
      school: "Cakrawala University",
      major: "Information Systems and Technology",
      period: "2024 - Present",
      icon: "🎓",
    },
    {
      school: "High School Minhaajushshobiriin",
      major: "Natural Science",
      period: "2021 - 2024",
      icon: "📚",
    },
  ];

  return (
    <section id="education" className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            My journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className="space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-2xl group-hover:bg-primary/20 transition-colors">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary transition-colors">
                    {item.school}
                  </h3>
                  <p className="text-gray-500 mt-1">{item.major}</p>
                  <p className="text-sm text-primary font-medium mt-2">
                    {item.period}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
