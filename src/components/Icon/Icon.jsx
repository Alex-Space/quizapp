export default function Icon({ iconClass, iconId, width, height, viewBox, title }) {
    return (
        <svg className={iconClass} width={width} height={height} viewBox={viewBox}>
            <title>{title}</title>
            <use href={`#${iconId}`} fill="currentColor" />
        </svg>
    );
}
