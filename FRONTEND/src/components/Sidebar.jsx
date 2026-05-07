import { useState } from "react";
import { MdInventory2, MdSpaceDashboard } from "react-icons/md";
import { SiMaterialdesignicons } from "react-icons/si";
import {
  TbLayoutSidebarLeftCollapse,
  TbLayoutSidebarLeftExpand,
  TbReportAnalytics,
} from "react-icons/tb";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState("true");

  return (
    <div className="flex flex-col justify-between items-start w-64 bg-blue-700 text-white h-full min-h-screen p-5">
      <div className="w-full">
        <h2 className="text-2xl w-full font-bold mb-8 border-b-2">Menu</h2>
        <ul className="flex flex-col justify-between items-center w-full gap-8 my-4">
          <li className="hover:bg-blue-500 py-1 px-10 flex justify-center items-center gap-3 cursor-pointer">{isOpen == 'false' ? <MdSpaceDashboard className="text-xl" /> : 'Dashboard' }</li>
          <li className="hover:bg-blue-500 py-1 px-10 flex justify-center items-center gap-3 cursor-pointer">{isOpen == 'false' ? <MdInventory2 className="text-xl" /> : 'Inventory' }</li>
          <li className="hover:bg-blue-500 py-1 px-10 flex justify-center items-center gap-3 cursor-pointer">{isOpen == 'false' ? <SiMaterialdesignicons className="text-xl" /> : 'Materials' }</li>
          <li className="hover:bg-blue-500 py-1 px-10 flex justify-center items-center gap-3 cursor-pointer">{isOpen == 'false' ? <MdSpaceDashboard className="text-xl" /> : 'Suppliers' }</li>
          <li className="hover:bg-blue-500 py-1 px-10 flex justify-center items-center gap-3 cursor-pointer">{isOpen == 'false' ? <MdSpaceDashboard className="text-xl" /> : 'Orders' }</li>
          <li className="hover:bg-blue-500 py-1 px-10 flex justify-center items-center gap-3 cursor-pointer">{isOpen == 'false' ? <TbReportAnalytics className="text-xl" /> : 'Reports' }</li>
        </ul>
      </div>
      <div className="w-full font-bold text-2xl flex justify-end items-center">
        {isOpen == "false" ? (
          <TbLayoutSidebarLeftExpand
            onClick={() => setIsOpen('true')}
            className="cursor-pointer"
          />
        ) : (
          <TbLayoutSidebarLeftCollapse
            onClick={() => setIsOpen('false')}
            className="cursor-pointer"
          />
        )}
      </div>
    </div>
  );
};

export default Sidebar;
