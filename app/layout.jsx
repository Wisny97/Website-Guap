import './globals.css';
import Nav from '@/components/Nav';

export const metadata={title:{default:'NEXUS — Premium AI Avatars',template:'%s — NEXUS'},description:'High-quality AI avatars for creators, developers and next-generation digital experiences.',keywords:['AI avatars','Unity avatars','3D characters','VRChat','Unreal Engine'],openGraph:{title:'NEXUS — Premium AI Avatars',description:'Create the future of digital characters.',type:'website'}};

export default function RootLayout({children}){return <html lang="en"><body><div className="noise"/><div className="ambient"><i/><i/><i/></div><Nav/>{children}<footer className="site-footer"><div className="logo"><span>N</span>NEXUS</div><p>Digital beings for unreal worlds.</p><span>© 2026 NEXUS LABS</span></footer></body></html>}
