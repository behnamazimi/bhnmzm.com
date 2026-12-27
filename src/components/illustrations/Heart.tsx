import {HALFTONE, Halftone} from "./Halftone"

const SHAPE = "M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8c0 6.2-8.5 11.3-8.5 11.3Z"

/** Outline only, unless `tint` names a fill class. */
export function Heart({tint, size = 24, className = ""}: { tint?: string; size?: number; className?: string }) {
    return (
        <svg className={`block overflow-visible ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            {tint && (
                <>
                    <Halftone/>
                    <path d={SHAPE} className={tint} transform="translate(-1.6 -1.4)"/>
                    <path d="M20.5 9.2c0 6.2-8.5 11.3-8.5 11.3s-3.6-2.2-6-5.5c6 1 11-1.5 14.3-7.2z" fill={HALFTONE}/>
                </>
            )}
            <path d={SHAPE} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
    )
}
