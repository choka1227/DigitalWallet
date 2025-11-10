import { Clock, MapPin, Phone, Calendar } from "lucide-react";
const infoItems = [
  {
    icon: Clock,
    title: "開放時間",
    content: "週二至週日 09:00 - 17:00",
    subtitle: "週一休館（國定假日除外）",
  },
  {
    icon: MapPin,
    title: "地址",
    content: "台北市中正區博物館路1號",
    subtitle: "捷運中正紀念堂站 1號出口",
  },
  {
    icon: Phone,
    title: "聯絡電話",
    content: "(02) 1234-5678",
    subtitle: "服務時間：09:00 - 17:00",
  },
  {
    icon: Calendar,
    title: "導覽服務",
    content: "每日 10:00、14:00",
    subtitle: "中文、英文、日文導覽",
  },
];

function VisitorInfoCard({ item }) {
  const IconComponent = item.icon;
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow text-left  mt-4">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
          <IconComponent className="w-4 h-4 text-red-600" />
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
      <p className="text-gray-900 font-medium mb-1">{item.content}</p>
      <p className="text-sm text-gray-600">{item.subtitle}</p>
    </div>
  );
}

VisitorInfoCard.List = function VisitorInfoList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto ">
      {infoItems.map((item, index) => (
        <VisitorInfoCard key={index} item={item} />
      ))}
    </div>
  );
};

export default VisitorInfoCard;
