import Calendar from "../components/Calender";
import CartData from "../components/CardData";
import CertificationsData from "../components/CertificationsData";
import InstructorData from "../components/InstructorData";
import RecentOrders from "../components/RecentOrders";
import TotalBookings from "../components/TotalBookings";
import TotalInventory from "../components/TotalInventory";

const Dashboard = () => {
  return (
    <div className="w-full">
      <h1 className="text-xl font-semibold mb-4">Dashboard</h1>

      <div className="w-full grid grid-cols-1 gap-3">
  
        <div className="w-full h-auto grid grid-cols-[2fr_1fr] gap-3">
          <div className="calendar h-full border border-gray-200 rounded bg-white"><Calendar/></div>
          <div className="total-booking h-full border border-gray-200 rounded bg-white"><TotalBookings/></div>
        </div>

        <div className="w-full h-auto grid grid-cols-[2fr_1fr] gap-3">
          <div className="recent-orders h-full border border-gray-200 rounded bg-white"><RecentOrders/></div>
          <div className="instructor h-full border border-gray-200 rounded bg-white"><InstructorData/></div>
        </div>

        <div className="w-full h-auto grid grid-cols-3 gap-3">
          <div className="total-inventory h-full border border-gray-200 rounded bg-white"><TotalInventory/></div>
          <div className="certificates h-full"><CertificationsData/></div>
          <div className="cards h-full"><CartData/></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
