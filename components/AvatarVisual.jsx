import Image from 'next/image';
export default function AvatarVisual({index=1,priority=false}){return <div className={`avatar-visual crop-${index}`}><Image src="/images/avatar-collective.png" alt={["Aeryn, synthetic cyber operative","Nyra, virtual architect","Kade, tactical digital human"][index]} fill priority={priority} sizes="(max-width: 768px) 100vw, 33vw"/></div>}
