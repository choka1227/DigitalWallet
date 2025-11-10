import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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
]

export function FeaturedExhibitions() {
  return (
    <section id="exhibitions" className="bg-secondary/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl lg:text-5xl">
            精選展覽
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
            從古代文明到當代藝術，每個展覽都是一場視覺與心靈的饗宴
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {exhibitions.map((exhibition, index) => (
            <Card key={index} className="group overflow-hidden border-border bg-card hover:shadow-lg transition-all">
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={exhibition.image || "/placeholder.svg"}
                  alt={exhibition.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground">{exhibition.tag}</Badge>
              </div>
              <CardContent className="p-6 space-y-3">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-card-foreground">{exhibition.title}</h3>
                  <p className="text-sm text-muted-foreground">{exhibition.date}</p>
                </div>
                <p className="text-muted-foreground leading-relaxed">{exhibition.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
