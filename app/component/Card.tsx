import Image from "next/image";
export function Card({ item }) {
  return (
    <div
      className={`relative w-[420px] rounded-xl border p-6 pt-12 shadow-sm ${
        item.highlight
          ? "bg-orange-50 border-orange-200"
          : "bg-white border-gray-200"
      }`}
    >
      {/* FLAG */}
      <div className="absolute -top-8 left-0">
        <div className="relative w-[42px] h-[42px]">
          <Image
            src={item.highlight ? "/redFlag.svg" : "/purpleFlag.svg"}
            alt="flag"
            width={42}
            height={42}
          />
          <span className="absolute top-[-18] inset-0 flex items-center justify-center text-white text-sm font-bold">
            {item.id}
          </span>
        </div>
      </div>

      <h3 className="font-semibold text-gray-800 text-sm mb-3">{item.title}</h3>
      <div className="flex">
        <div className="text-black">Skills: </div>
        <div className="flex flex-wrap gap-2">
          {item.skills.map((skill, i) => (
            <span
              key={i}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
