import React from 'react';

const colorMap = {
    purple: "border-purple-500 text-purple-700",
    green: "border-green-500 text-green-700",
    yellow: "border-yellow-500 text-yellow-700",
    indigo: "border-indigo-500 text-indigo-700",
};

const Card = ({ title, color, children }) => {
  const headerClasses = colorMap[color] || "border-gray-500 text-gray-700";
  
  return (
    <div className="bg-white p-4 rounded-xl shadow-2xl h-full flex flex-col transition duration-300 hover:shadow-indigo-300/50">
      <h3 className={`text-2xl font-bold mb-4 border-b-4 pb-2 ${headerClasses}`}>
        {title}
      </h3>
      <div className="flex-grow">
        {children}
      </div>
    </div>
  );
};

export default Card;