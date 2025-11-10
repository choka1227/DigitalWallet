import { Link } from "react-router-dom";
import ExhibitionCard from "../../components/ExhibitionCard";
import VisitorInfoCard from "../../components/VisitorInfoCard";
function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl md:text-5xl font-bold text-slate-900 leading-tight">
              探索藝術與文化的殿堂
            </h1>
            <p className="text-lg md:text-sm text-slate-600">
              沉浸在千年歷史與當代藝術的交織中，體驗世界級展覽與珍貴館藏。
            </p>
            <div>
              <button className="bg-black rounded-lg px-4 py-2 mr-4">
                <Link to="/tickets" className="text-white  font-bold  ">
                  立即購票
                </Link>
              </button>
              <button className="bg-white  rounded-lg px-4 py-2 border border-gray-300">
                <Link to="/tickets" className="text-black  font-bold  ">
                  探索展覽
                </Link>
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
            <img
              src="/museum-interior-with-classical-art-sculptures-and-.jpg"
              alt="博物館內部"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className=" m-5 items-center text-center p-5">
          <h1 className="text-2xl font-bold">精選展覽</h1>
          <p className="mt-2 text-gray-600 ">
            從古代文明到當代藝術，每個展覽都是一場視覺與心靈的饗宴
          </p>

          <ExhibitionCard.List />
        </div>
        <div className=" m-5 items-center text-center p-5">
          <h1 className="text-2xl font-bold">參觀資訊</h1>
          <p className="mt-2 text-gray-600 ">
            規劃您的參觀行程，讓每一次造訪都充滿驚喜與收穫
          </p>
          <VisitorInfoCard.List />
        </div>
      </div>
    </div>
  );
}

export default Home;
