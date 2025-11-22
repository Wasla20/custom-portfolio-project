import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { skillsApi, projectsApi, Skill, Project } from '../services/api';

const Home: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [skillsRes, projectsRes] = await Promise.all([
          skillsApi.getAll(),
          projectsApi.getFeatured(),
        ]);
        setSkills(skillsRes.data);
        setFeaturedProjects(projectsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-light-bg dark:bg-dark-bg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-light-bg dark:bg-dark-bg transition-colors duration-200">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white">
              Full Stack Developer
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-600 dark:text-gray-400">
              Building modern web applications with passion and precision
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/projects"
                className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Projects
              </Link>
              <Link
                to="/contact"
                className="border-2 border-primary-500 text-primary-500 px-8 py-3 rounded-lg font-semibold hover:bg-primary-500 hover:text-white transition-colors"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                About Me
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                I am a passionate full-stack developer with expertise in building scalable web applications. 
                I love turning complex problems into simple, beautiful, and intuitive solutions.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                With years of experience in modern web technologies, I specialize in React, Node.js, 
                and creating seamless user experiences that make a difference.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 font-semibold transition-colors"
              >
                Let us work together <ArrowRight size={20} />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-lg h-96 border border-primary-500/30 flex items-center justify-center">
              <div className="text-6xl">👨‍💻</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Skills and Technologies
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="bg-light-card dark:bg-dark-card p-6 rounded-lg border border-light-border dark:border-dark-border hover:border-primary-500/50 transition-all duration-300"
              >
                <div className="text-4xl mb-3 text-center">💻</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-center">{skill.name}</h3>
                <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-2 mb-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${skill.proficiency}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">{skill.proficiency}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Featured Projects</h2>
              <div className="w-24 h-1 bg-primary-500"></div>
            </div>
            <Link
              to="/projects"
              className="text-primary-500 hover:text-primary-400 flex items-center gap-2 font-semibold transition-colors"
            >
              View All <ArrowRight size={20} />
            </Link>
          </div>
          
          {featuredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">No featured projects yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-light-card dark:bg-dark-card rounded-lg border border-light-border dark:border-dark-border overflow-hidden hover:border-primary-500/50 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="h-48 bg-gradient-to-br from-primary-500/20 to-primary-600/20 border-b border-light-border dark:border-dark-border flex items-center justify-center">
                    <div className="text-4xl">🚀</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 text-sm">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.split(',').slice(0, 3).map((tech, index) => (
                        <span
                          key={index}
                          className="bg-primary-500/10 text-primary-400 px-3 py-1 rounded-full text-xs border border-primary-500/30"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4 items-center">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                      <Link
                        to={`/projects/${project.slug}`}
                        className="ml-auto text-primary-500 hover:text-primary-400 flex items-center gap-1 font-semibold text-sm transition-colors"
                      >
                        Details <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500/10 to-primary-600/10 border-y border-primary-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Start a Project?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Let us build something amazing together
          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
