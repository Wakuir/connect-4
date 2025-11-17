import { motion } from "framer-motion";

type TokenProps = {
    color: string;
    cellY: number;
    cellWidth: number;
    cellSpacing: number;
    animate: boolean
};

function Token({ color, cellY, cellWidth, cellSpacing, animate }: TokenProps) {
    return (
        <>
            {animate ? <motion.div
                initial={{
                    top: 0
                }}
                animate={{
                    top: `${cellY * cellWidth + cellY * cellSpacing}rem`,
                }}
                transition={{
                    duration: .5,
                    ease: "anticipate"
                }}
                style={{
                    background: `${color}`,
                }}
                className={
                    `absolute
                w-14 h-14 rounded-full 
                border-4 border-white/20
                shadow-md 
                `
                }>
            </motion.div> :
                <div
                    style={{
                        background: `${color}`,
                        top: `${cellY * cellWidth + cellY * cellSpacing}rem`,
                    }}
                    className={
                        `absolute
                w-14 h-14 rounded-full 
                border-4 border-white/20
                shadow-md 
                `
                    }>

                </div>}
        </>
    )
}

export default Token