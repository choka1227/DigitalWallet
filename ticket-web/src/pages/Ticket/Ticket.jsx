import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Check } from "lucide-react";
import TicketCart from "../../components/TicketCart";
import TicketList from "../../components/TicketList";
import { CartProvider } from "../../contexts/CartContext";
function Ticket() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-6 py-8 max-w-6xl">
          <Link
            to="/"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 font-medium mb-8 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            返回首頁
          </Link>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">選擇票券</h1>
            <p className="text-gray-600">請選擇您需要的票券類型與數量</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <TicketList />

              <div className="bg-gray-100 rounded-xl p-6 mt-6">
                <h3 className="font-bold text-gray-900 mb-4">購票須知</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      票券當日有效，請妥善保管
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">6歲以下兒童免費入場</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <TicketCart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </CartProvider>
  );
}

export default Ticket;
