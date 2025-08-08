import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-b from-blue-50 to-white py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none text-blue-800">
                Advanced Chemical Solutions for Egypt &amp; Middle East
              </h1>
              <p className="max-w-[600px] text-gray-600 md:text-xl lg:text-2xl">
                Leading distributor of chemicals, laboratory furniture, and industrial equipment for over two decades.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button className="bg-blue-800 hover:bg-blue-700" size="lg">
                Explore Products
              </Button>
              <Button variant="outline" size="lg">
                Learn About Us
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-[300px] w-full md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-xl">
              <ImagePlaceholder 
                category="hero" 
                text="Advanced laboratory equipment and chemicals"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-800/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}