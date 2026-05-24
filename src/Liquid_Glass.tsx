interface Liquid_GlassProps {
    text: string;
    type: "button" | "div";
    height?: string;
    width?: string;
}



const Liquid_Glass = ({ text, type, height, width }: Liquid_GlassProps) => {
  return type === "button" ? (
  <button className={"z-20 inset-shadow-white-500 " + (height || "h-10") + " " + (width || "w-30") + " rounded-3xl border border-white/10   bg-transparent tracking-wider text-white/10 backdrop-blur-sm hover:scale-105 transition duration-300 hover:bg-white/1.5 inset-shadow-sm inset-shadow-white/5 shadow-lg active:scale-95 "}>

      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_75%_100%] from-white/20 to-zinc-900/5 to-40% shadow-xs">
        <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
          <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">{text}</div></div></div></div>
          </div>
        </div>
      </div>
    </button>
    ):
(
     <div className={"z-20 inset-shadow-white-500 " + (height || "h-10") + " " + (width || "w-30") + " rounded-3xl border border-white/10   bg-transparent tracking-wider text-white/10 backdrop-blur-sm hover:scale-105 transition duration-300 hover:bg-white/1.5 inset-shadow-sm inset-shadow-white/5 shadow-lg active:scale-95 "}>

      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_75%_100%] from-white/20 to-zinc-900/5 to-40% shadow-xs">
        <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
          <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">
            <div className="flex h-full w-full items-center justify-center rounded-3xl bg-radial-[at_-110%_-100%] from-white/1 via-white/5 to-transparent to-60%">{text}</div></div></div></div>
          </div>
        </div>
      </div>
    </div>
)
}
  

export default Liquid_Glass
