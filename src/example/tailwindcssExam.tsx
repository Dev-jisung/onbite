import "./App.css";

function App() {
  return (
    <div>
      {/* 1. 타이포그래프 */}
      <div className="text-xs text-indigo-500">text-xs</div>
      <div className="text-sm text-[rgb(100,30,200)]">text-sm</div>
      <div className="text-lg font-bold">text-lg</div>
      <div className="text-xl font-black">text-xl</div>
      <div className="text-2xl font-extrabold">text-2xl</div>
      <div className="text-[13px]">text-13px</div>
      {/* 2. background color */}
      <div className="bg-amber-500">black</div>
      {/* 3. size */}
      <div className="h-50 w-20 bg-blue-800">box</div>
      {/* 4. padding */}
      <div className="m-5 h-50 w-50 bg-red-500 px-5">
        <div className="h-full w-full bg-blue-600"></div>
      </div>
      {/* 5. border */}
      <div className="rounded-2xl border">border</div>
      <div className="border-2">border-2</div>
      <div className="m-5 border-x-2">border-x</div>
      <div className="m-5 border-y-4">border-y</div>
      <div className="m-5 border-l-4">border-l</div>
      {/* 6. flex container */}
      <div className="flex flex-row items-center justify-between">
        <div className="h-10 w-10 border">1</div>
        <div className="h-20 w-10 flex-1 border">2</div>
        <div className="w-10 border">3</div>
        <div className="w-10 border">4</div>
      </div>
    </div>
  );
}

export default App;
