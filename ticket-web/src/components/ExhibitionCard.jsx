const exhibitions = [
  {
    title: "古文明的光輝",
    description: "探索古埃及、希臘與羅馬的璀璨文明",
    image: "/ancient-egyptian-artifacts-and-sculptures-in-museu.jpg",
    tag: "常設展",
    date: "全年開放",
  },
  {
    title: "當代藝術特展",
    description: "匯聚全球頂尖當代藝術家的創新作品",
    image: "/modern-contemporary-art-gallery-with-colorful-pain.jpg",
    tag: "特展",
    date: "2025.01 - 2025.06",
  },
  {
    title: "東方美學",
    description: "中國、日本與韓國的傳統藝術精粹",
    image: "/asian-art-museum-with-traditional-chinese-painting.jpg",
    tag: "常設展",
    date: "全年開放",
  },
];

function ExhibitionCard({ exhibition }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden mt-4 h-50">
        <img
          src={exhibition.image}
          alt={exhibition.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <span className="absolute top-2 left-2 px-2 py-1 text-xs font-bold rounded bg-red-700 text-white">
          {exhibition.tag}
        </span>
      </div>
      <div className="m-4 text-left">
        <h2 className="text-xl font-semibold">{exhibition.title}</h2>
        <span className="mt-1 text-xs text-gray-600">{exhibition.date}</span>
        <p className="mt-1   text-sm text-gray-700">{exhibition.description}</p>
      </div>
    </div>
  );
}

ExhibitionCard.List = function ExhibitionsList() {
  return (
    <div
      id="featured-exhibitions"
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"
    >
      {exhibitions.map((exhibition, index) => (
        <ExhibitionCard key={index} exhibition={exhibition} />
      ))}
    </div>
  );
};
export default ExhibitionCard;
