import Image from "next/image";

const journeyData = [
  {
    id: 1,
    title: "Powers of AI",
    skills: ["AI Fundamentals"],
    side: "left",
    highlight: true,
  },
  {
    id: 2,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming", "Data Types", "Skill 1", "Skill 2"],
    side: "right",
  },
  {
    id: 3,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming", "Data Types"],
    side: "left",
  },
  {
    id: 4,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming", "Data Types"],
    side: "right",
  },
  {
    id: 5,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming"],
    side: "left",
  },
  {
    id: 6,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming", "Data Types"],
    side: "right",
    highlight: true,
  },
  {
    id: 7,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming"],
    side: "left",
  },
  {
    id: 8,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming", "Data Types"],
    side: "right",
  },
  {
    id: 9,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming"],
    side: "left",
    highlight: true,
  },
  {
    id: 10,
    title: "Python Programming with AI, Cloud Fundamentals With AI",
    skills: ["Python", "Programming"],
    side: "right",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[url('/ai-journey-bg.svg')] bg-cover bg-top px-6 py-10">
      <div className="max-w-7xl mx-auto relative">
        {/* HEADER */}
        <div className="mb-20">
          <Image src="/logo.svg" alt="logo" width={120} height={40} />
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold">Step 04</span>
              <span className="text-sm text-gray-400">/ 05</span>
            </div>
            <div className="h-1.5 w-64 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-orange-500 rounded-full" />
            </div>
          </div>
        </div>

        {/* CENTER ROAD */}
        <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 h-full">
          <div className="w-12 h-full bg-black rounded-full relative">
            <div className="absolute inset-0 flex justify-center">
              <div className="w-px h-full border-dashed border border-white opacity-70" />
            </div>
          </div>
        </div>

        {/* TIMELINE LIST */}
        <div className="flex flex-col gap-4">
          {journeyData.map((item) => {
            const isLeft = item.side === "left";

            return (
              <div
                key={item.id}
                className="relative flex items-center min-h-[160px]"
              >
                {/* LEFT CARD */}
                <div
                  className={`w-1/2 flex ${isLeft ? "justify-start pr-20" : ""}`}
                >
                  {isLeft && <Card item={item} />}
                </div>

                {/* RIGHT CARD */}
                <div
                  className={`w-1/2 flex ${!isLeft ? "justify-end pl-20" : ""}`}
                >
                  {!isLeft && <Card item={item} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* CARD */
function Card({ item }) {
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
