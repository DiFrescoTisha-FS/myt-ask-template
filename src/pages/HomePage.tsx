import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { useAppStore } from '../store/appStore';
import { motion } from 'framer-motion';

/**
 * Home Page Component
 * 
 * LEARNING NOTE: This demonstrates how to use Framer Motion
 * for animations and Zustand for state management in a page component.
 */

export default function HomePage() {
  const { isLoading, setLoading } = useAppStore();
  
  const handleGetStarted = () => {
    setLoading(true);
    // TODO(TRAINING): Implement actual navigation or action
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Home | mytCreative</title>
        <meta name="description" content="Welcome to mytCreative - Advancing future generations of digital creative minds" />
      </Helmet>

      <div className="space-y-16 py-8">
        {/* Hero Section */}
        <motion.section 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to <span className="gradient-text">mytCreative</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Advancing future generations of digital creative minds through 
            innovative technology solutions and comprehensive education programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              disabled={isLoading}
            >
              {isLoading ? 'Loading...' : 'Get Started'}
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </motion.section>

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="p-6 rounded-lg border card-hover"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </section>

        {/* CTA Section */}
        <motion.section 
          className="bg-muted/50 rounded-xl p-8 md:p-16 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our Digital GAP Program and transform your creative vision into 
            powerful digital solutions.
          </p>
          <Button size="lg">Join the Program</Button>
        </motion.section>
      </div>
    </>
  );
}

// Feature data
const features = [
  {
    icon: '🚀',
    title: 'Modern Technology Stack',
    description: 'Built with React, TypeScript, and the latest web technologies for optimal performance.'
  },
  {
    icon: '🎓',
    title: 'Educational Excellence',
    description: 'Comprehensive learning resources and mentorship programs to accelerate your growth.'
  },
  {
    icon: '🔧',
    title: 'Production Ready',
    description: 'Enterprise-grade architecture with best practices and deployment strategies.'
  }
];