import React from "react";

const StatCard = ({ label, value }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <p className="text-xs text-slate-600 sm:text-sm">{label}</p>
      <p className="mt-1 text-xl font-bold sm:text-2xl text-slate-900">
        {value}
      </p>
    </div>
  );
};

export default StatCard;
