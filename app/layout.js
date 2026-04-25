import Link from 'next/link';
export default function RootLayout({ children }){
  return(
    <html>
    <body>
        
    <header style={{display:'flex', padding:'15px 30px',background:'#111',color:'white'}}>
        <h1 >WebNest</h1>
    <nav style={{color:'white',margin:'30px 800px'}}>
      <Link href="/" style={{color:'white',margin:'1px 20px',padding:'10px 10px',textDecoration:'none'}}>Home</Link>
      <Link href="/about" style={{color:'white',margin:'1px 20px',padding:'10px 10px',textDecoration:'none'}}>About</Link>
      <Link href="/services" style={{color:'white',margin:'1px 20px',padding:'10px 10px',textDecoration:'none'}}>Services</Link>
    </nav>
    </header>
    {children}
   
    </body>
    </html>
  );
}