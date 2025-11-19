import { motion } from "motion/react";
import { Badge } from "./ui/badge";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        "React.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "Responsive Design",
        "Git",
      ],
    },
    {
      title: "Backend",
      skills: [
        "PHP",
        "Laravel",
        "SQL",
        "MySQL",
        "REST API",
        "C#",
        "MVC",
        "Authentication",
      ],
    },
    {
      title: "Outils & Autres",
      skills: [
        "Git & GitHub",
        "VS Code",
        "Composer",
        "npm",
        "Postman",
        "phpMyAdmin",
        "Figma",
        "Agile/Scrum",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Compétences & Technologies</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Un ensemble complet de technologies modernes que j'utilise pour
            construire des applications web exceptionnelles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-background rounded-lg p-6 border shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <h3 className="mb-6 text-center">{category.title}</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    whileHover={{ scale: 1.1, rotate: 2 }}
                  >
                    <Badge variant="secondary" className="px-3 py-1 cursor-pointer">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}