import { motion } from "motion/react";
import { Code2, Rocket, Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const features = [
    {
      icon: Code2,
      title: "Code Propre",
      description: "Écriture de code maintenable, évolutif et bien documenté.",
    },
    {
      icon: Rocket,
      title: "Performance Optimale",
      description: "Optimisation des applications pour la rapidité et l'efficacité.",
    },
    {
      icon: Users,
      title: "Centré Utilisateur",
      description: "Création d'expériences intuitives que les utilisateurs adorent.",
    },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">À Propos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Développeur web junior de 20 ans, passionné par la création d'applications
            web innovantes et la résolution de problèmes techniques.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1707528041466-83a325f01a3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYzMzU1MzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Developer workspace"
              className="rounded-lg w-full h-[400px] object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-4">Créer des Expériences Numériques</h3>
            <p className="text-muted-foreground mb-4">
              En tant que développeur web junior, je me spécialise dans la création
              d'applications web responsives et performantes. Mon expertise couvre
              à la fois le frontend avec React.js, TypeScript et Tailwind CSS, et
              le backend avec PHP, Laravel et SQL.
            </p>
            <p className="text-muted-foreground mb-6">
              Je reste constamment à jour avec les dernières technologies et les
              meilleures pratiques du développement web. Mon objectif est de fournir
              des solutions modernes qui répondent aux besoins des utilisateurs et
              aux objectifs business.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
                <CardContent className="p-6 text-center">
                  <motion.div
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    <feature.icon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}