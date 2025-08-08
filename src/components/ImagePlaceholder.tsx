interface ImagePlaceholderProps {
  category: string;
  width?: number;
  height?: number;
  text?: string;
  bgColor?: string;
}

export function ImagePlaceholder({ 
  category,
  width = 800, 
  height = 600,
  text,
  bgColor
}: ImagePlaceholderProps) {
  // These are free stock photo placeholders from Unsplash
  const placeholders = {
    hero: "https://images.unsplash.com/photo-1616458964840-5108e4d3adb3?q=80&w=2574&auto=format&fit=crop",
    chemical: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?q=80&w=2670&auto=format&fit=crop",
    lab: "https://images.unsplash.com/photo-1581093806997-124204d9fa9d?q=80&w=2670&auto=format&fit=crop",
    industrial: "https://images.unsplash.com/photo-1581094488379-6a10d04c0f04?q=80&w=2670&auto=format&fit=crop",
    team: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2574&auto=format&fit=crop",
    safety: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=2670&auto=format&fit=crop",
    equipment: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=2670&auto=format&fit=crop",
    partnership: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=2670&auto=format&fit=crop",
    corporate: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2648&auto=format&fit=crop",
    building: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop",
    product: "https://images.unsplash.com/photo-1592659762303-90081d34b277?q=80&w=2573&auto=format&fit=crop",
    research: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2525&auto=format&fit=crop",
    default: "/images/landscape.jpg",
  };

  const imageUrl = placeholders[category as keyof typeof placeholders] || placeholders.default;
  
  return (
    <div 
      style={{ 
        backgroundColor: bgColor || 'transparent', 
        width: width, 
        height: height 
      }}
      className="flex items-center justify-center overflow-hidden"
    >
      <img 
        src={`${imageUrl}&w=${width}&h=${height}`} 
        alt={text || `${category} image`}
        width={width} 
        height={height}
        className="object-cover rounded-md"
      />
    </div>
  );
}