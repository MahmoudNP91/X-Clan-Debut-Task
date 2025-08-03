import { useTypewriter } from "react-simple-typewriter";
import Timer from "./timer";
import MessageOverlay from "./overlay";
function Frame() {
    const [text] = useTypewriter({
        words: ['Connecting.....'],
        loop: {},
        typeSpeed: 70,
        deleteSpeed: 60,
    })
    return (
        <div className="frame w-10/12 bg-gray-200 m-auto rounded p-2">
            <div className="profile border rounded w-fit m-auto p-2 text-gray-800 flex flex-col justify-center items-center">
                <img src="../public/ron-bottitta_2978570.jpg" className="aspect-square w-18 rounded-full" alt="trainer img" />
                <p className="font-bold text-[1rem] hover:opacity-80 cursor-default">Mahmoud Ahmed</p>
                <p className="font-bold text-[1.1rem] hover:opacity-80 cursor-default">Online Fitness Coach</p>
                <p className="font-bold text-[1.1rem] hover:opacity-80 cursor-default">ISSA Certified Fitness Trainer</p>
            </div>
            <div className="border mt-2 p-2 relative">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end justify-center items-center gap-2">
                    <div className="lg:w-7/12 lg:h-[50vh] w-full h-[50vh] border bg-gray-400 text-2xl flex items-center justify-center">{text}</div>
                    <div className="lg:w-5/12 lg:h-[40vh] w-full h-[30vh] border bg-gray-400 text-2xl flex items-center justify-center">{text}</div>
                </div>
                <Timer/>
                <MessageOverlay/>
            </div>
        </div>
    )
}

export default Frame;