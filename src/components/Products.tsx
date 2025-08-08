import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

const productCategories = [
  {
    id: "chemicals",
    name: "Chemicals",
    products: [
      {
        name: "Laboratory Reagents",
        description: "High-purity reagents for analytical testing and research applications.",
        badge: "Popular",
      },
      {
        name: "Industrial Solvents",
        description: "High-quality solvents for industrial manufacturing processes.",
      },
      {
        name: "Specialty Chemicals",
        description: "Custom chemicals formulated for specific industrial applications.",
      },
      {
        name: "Analytical Standards",
        description: "Certified reference materials for calibration and quality control.",
      },
    ],
  },
  {
    id: "furniture",
    name: "Lab Furniture",
    products: [
      {
        name: "Laboratory Workbenches",
        description: "Durable and chemical-resistant workstations for laboratory environments.",
      },
      {
        name: "Fume Hoods",
        description: "High-performance fume extraction systems for safe handling of chemicals.",
        badge: "Featured",
      },
      {
        name: "Storage Solutions",
        description: "Specialized cabinets for safe chemical and equipment storage.",
      },
      {
        name: "Safety Equipment",
        description: "Emergency showers, eyewash stations, and safety cabinets.",
      },
    ],
  },
  {
    id: "equipment",
    name: "Equipment",
    products: [
      {
        name: "Analytical Instruments",
        description: "Precision instruments for chemical analysis and quality control.",
        badge: "New",
      },
      {
        name: "Process Equipment",
        description: "Industrial-scale equipment for chemical processing and manufacturing.",
      },
      {
        name: "Laboratory Glassware",
        description: "Premium quality glassware for laboratory applications.",
      },
      {
        name: "Measurement Devices",
        description: "Calibrated instruments for accurate measurements in laboratory settings.",
      },
    ],
  },
];

export function Products() {
  return (
    <section id="products" className="bg-white py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              Our Products
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-800">
              Quality Products for Every Industry
            </h2>
            <p className="max-w-[700px] text-gray-600 md:text-xl">
              Browse our extensive range of chemical products, laboratory furniture, and industrial equipment.
            </p>
          </div>
        </div>
        
        <Tabs defaultValue="chemicals" className="mt-12">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            {productCategories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {productCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-6">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {category.products.map((product, index) => (
                  <Card key={index} className="overflow-hidden border border-blue-100">
                    <CardContent className="p-0">
                      <div className="h-48 relative overflow-hidden">
                        <ImagePlaceholder 
                          category={category.id === "chemicals" ? "chemical" : 
                                   category.id === "furniture" ? "safety" : "equipment"}
                          height={200}
                          text={`${product.name} - Chemi Net product`}
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-blue-800">{product.name}</h3>
                          {product.badge && (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                              {product.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{product.description}</p>
                        <Button variant="outline" className="w-full mt-2 border-blue-800 text-blue-800 hover:bg-blue-50">
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="flex justify-center mt-8">
                <Button className="bg-blue-800 hover:bg-blue-700">View All {category.name}</Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}