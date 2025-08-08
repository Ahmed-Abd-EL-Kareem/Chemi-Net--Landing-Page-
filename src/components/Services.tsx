import { Card, CardContent } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

const services = [
  {
    title: "Chemical Distribution",
    description: "Premium quality chemicals for research, industry, and manufacturing with certified quality standards.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-800"
      >
        <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"></path>
        <path d="M8.5 2h7"></path>
        <path d="M7 16h10"></path>
      </svg>
    ),
  },
  {
    title: "Laboratory Furniture",
    description: "Ergonomic and durable laboratory furniture solutions designed for safety and efficiency.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-800"
      >
        <rect width="16" height="16" x="4" y="4" rx="2"></rect>
        <path d="M4 13h16"></path>
        <path d="M4 9h16"></path>
        <path d="M8 4v16"></path>
        <path d="M12 4v16"></path>
        <path d="M16 4v16"></path>
      </svg>
    ),
  },
  {
    title: "Industrial Equipment",
    description: "State-of-the-art industrial equipment for manufacturing, processing, and production facilities.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-800"
      >
        <path d="M14 6.5a2 2 0 0 0-2.5-1.94l-7 1.76A2 2 0 0 0 3 8.26V15.5a2.1 2.1 0 0 0 1.8 2.06l7.3 1.83a2.1 2.1 0 0 0 2.6-2.06V6.5Z"></path>
        <path d="m7 10 4-1"></path>
        <path d="M7 14.5V7.5"></path>
        <path d="M14 6.5v6"></path>
        <path d="M18 16.17a5 5 0 1 0 0-10.33"></path>
      </svg>
    ),
  },
  {
    title: "Technical Consultation",
    description: "Expert advice and technical support from industry professionals for optimal solutions.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-800"
      >
        <path d="M2 21a8 8 0 0 1 13.292-6"></path>
        <circle cx="10" cy="8" r="5"></circle>
        <path d="m16 19 2 2 4-4"></path>
      </svg>
    ),
  },
  {
    title: "Quality Assurance",
    description: "Rigorous quality control standards ensuring all products meet international specifications.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-800"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
    ),
  },
  {
    title: "Global Partnerships",
    description: "Access to premium products through our extensive network of global manufacturing partners.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-800"
      >
        <circle cx="18" cy="18" r="3"></circle>
        <circle cx="6" cy="6" r="3"></circle>
        <path d="M13 6h3a2 2 0 0 1 2 2v7"></path>
        <path d="M11 18H8a2 2 0 0 1-2-2V9"></path>
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="bg-blue-50 py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              Our Services
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-800">
              Comprehensive Solutions for Your Needs
            </h2>
            <p className="max-w-[700px] text-gray-600 md:text-xl">
              We provide a wide range of products and services to support industries across Egypt and the Middle East.
            </p>
          </div>
        </div>
        
        <div className="flex justify-center my-12">
          <div className="rounded-lg overflow-hidden shadow-xl w-full max-w-4xl">
            <ImagePlaceholder 
              category="industrial" 
              width={1200}
              height={400}
              text="Chemi Net industrial equipment and laboratory solutions"
            />
          </div>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden border border-blue-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col space-y-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-800">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}