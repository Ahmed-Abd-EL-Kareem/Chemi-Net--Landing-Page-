import { Card, CardContent } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <div className="order-2 md:order-1">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <ImagePlaceholder
                category="lab"
                width={600}
                height={400}
                text="Modern laboratory with Chemi Net equipment"
              />
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-4">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              About Us
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-800">
              Leading Chemical Distribution for Over 20 Years
            </h2>
            <p className="text-gray-600 md:text-xl">
              Chemi Net has established itself as a leader in chemical distribution and laboratory solutions in Egypt,
              building strong partnerships with leading global companies.
            </p>
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:gap-12 mt-12">
          {/* Mission Card */}
          <Card className="overflow-hidden border-2 border-blue-200 shadow-md">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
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
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-800">Our Mission</h3>
              <p className="text-gray-600">
                To provide comprehensive chemical and laboratory solutions that meet the highest international standards,
                while supporting local industries and research institutions throughout Egypt and the Middle East.
              </p>
            </CardContent>
          </Card>
          
          {/* Vision Card */}
          <Card className="overflow-hidden border-2 border-blue-200 shadow-md">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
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
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-800">Our Vision</h3>
              <p className="text-gray-600">
                To be the leading distributor of chemical products and laboratory equipment in the region,
                distinguished by our commitment to quality, safety, and innovation.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}