import React from "react";

export default async function Footer() {
  return (
    <div className={"sticky bottom-0"}>
      <header className="flex flex-col sm:flex-row items-center justify-around flex-wrap p-2 gap-4 bg-blue-950 rounded-t-3xl">
        <div
          className={
            "flex flex-row items-center gap-4 justify-center sm:justify-start"
          }
        >
          <h1 className={"min-w-min text-nowrap font-bold text-white/50"}>
            Dental Connect &copy; 2025
          </h1>
        </div>
      </header>
    </div>
  );
}
