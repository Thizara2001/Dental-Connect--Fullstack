export default function Home() {
  return (
    <div className={"flex flex-col justify-center items-center h-full w-full"}>
      <h1
        className={
          "text-[6em] font-bold text-center bg-gradient-to-r from-green-500 to-blue-700 bg-clip-text text-transparent animate-pulse"
        }
      >
        Welcome to Dental Connect
      </h1>
      <p className={"text-2xl text-center text-gray-500"}>
        The one-stop solution for all your dental needs
      </p>
    </div>
  );
}
