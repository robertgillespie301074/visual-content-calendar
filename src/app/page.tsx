import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Visual Content Calendar
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          AI-powered content planning tool that helps digital marketers create, optimize, and schedule content at scale
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature) => (
            <div key={feature.title} className="p-6 bg-white rounded-xl shadow-md">
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <Link 
          href="/dashboard"
          className="inline-block bg-purple-600 text-white px-8 py-3 rounded-full font-medium hover:bg-purple-700 transition-colors"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}

const features = [
  {
    title: "AI-Powered Ideas",
    description: "Generate unique content ideas tailored to your niche with multiple variations",
  },
  {
    title: "Platform Optimization",
    description: "Automatically format content for different social media platforms",
  },
  {
    title: "Smart Scheduling",
    description: "Get AI-suggested optimal posting times based on audience engagement",
  },
]; 