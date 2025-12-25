const images = ["cake.png","red-shirt.png","cup.png","25.png","croi.png","flower.png"];
const colors = ["bg-[var(--sienne-pink)]", "bg-[var(--terra-med-green)]", "bg-[var(--sienne-terracotta)]", "bg-[var(--terra-med-green)]", "bg-[var(--sienne-green)]", "bg-[var(--terra-med-green)]"];
const sizes = ["w-52 h-52", "w-42 h-42", "w-42 h-42 mb-8", "w-42 h-42 mt-4", "w-42 h-42","w-38 h-38 mb-8"]


export default function ImageCard() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* الصور مع خلفية ملونة */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {images.map((image, index) => (
          <div
            key={index}
            className={`${colors[index % colors.length]} w-32 h-32 aspect-square rounded-sm flex items-center justify-center hover:scale-105 transition-transform duration-300`}
          >
            <img
              src={`/${image}`}
              alt={`Image ${index + 1}`}
              className={`${sizes[index % sizes.length]} object-contain`}
            />
          </div>
        ))}
      </div>

    </div>
  );
}
