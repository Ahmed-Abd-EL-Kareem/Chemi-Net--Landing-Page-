import { Card, CardContent } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

const partners = [
  { name: "ChemCorp International", origin: "Germany", specialty: "Specialty Chemicals" },
  { name: "LabTech Systems", origin: "USA", specialty: "Laboratory Equipment" },
  { name: "BioPharma Solutions", origin: "Switzerland", specialty: "Pharmaceutical Chemicals" },
  { name: "IndusTech Global", origin: "Japan", specialty: "Industrial Equipment" },
  { name: "NordicChem", origin: "Sweden", specialty: "Research Reagents" },
  { name: "MedLabSupply", origin: "France", specialty: "Medical Laboratory Solutions" },
];

export function Partners() {
  return (
    <section id="partners" className="bg-blue-50 py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              Global Partnerships
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-800">
              Working with Leading Global Companies
            </h2>
            <p className="max-w-[700px] text-gray-600 md:text-xl">
              For over two decades, Chemi Net has built strong partnerships with world-leading companies to bring advanced solutions to Egypt and the Middle East.
            </p>
          </div>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mt-12">
          {partners.map((partner, index) => (
            <Card key={index} className="overflow-hidden border border-blue-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col items-center justify-center space-y-3">
                <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-blue-100">
                  <ImagePlaceholder 
                    category="corporate" 
                    width={64} 
                    height={64} 
                    text={`${partner.name} logo`}
                    bgColor="white"
                  />
                </div>
                <h3 className="text-lg font-bold text-center text-blue-800">{partner.name}</h3>
                <div className="text-sm text-gray-600 text-center">
                  <p>{partner.origin}</p>
                  <p className="font-medium">{partner.specialty}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 flex flex-col items-center text-center">
          <p className="max-w-[500px] text-gray-600">
            Our global partnerships enable us to provide the highest quality products and solutions to meet the diverse needs of our clients across various industries.
          </p>
        </div>
      </div>
    </section>
  );
}