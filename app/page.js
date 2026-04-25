export default function Home()
{
    return(
        <html>
            <head>
                <title>Home</title>
            </head>
        <body>
        
        <section style={{height:'100vh',background:'linear-gradient(#4facfe,#00f2fe)',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',color:'#303030'}}>
            <h1>Welcome to WebNest Software Training Institute</h1>
            <h2>Upgrade Your Skills. Build Your Career in IT.</h2>
            <div style={{background:'linear-gradient(#e66465,#9198e5)',padding:'30px',border:'5px solid #eeee',borderRadius:'100px',textAlign:'center',color:'#fcfcfc'}} >
            <p >Build Smart. Grow Fast. Stay Connected.</p>
            <p>WebNest Software Training Institute is a leading computer education centre <br></br>
                focused on delivering practical and job-oriented training. We help students <br></br>
                and beginners learn programming, web development, and essential computer skills.</p>

            <p>
                Our courses are designed with real-time examples and hands-on practice to make <br></br>
                learning simple, effective, and career-focused.</p></div>
            <button style={{padding:'15px 25px',border:'none',margin:'15px',cursor:'pointer',transition: '0.3s',borderRadius:'50%'}} >Get Started</button>
            <button style={{padding:'15px 25px',border:'none',margin:'15px',cursor:'pointer',transition: '0.3s',borderRadius:'50%'}}>Join Now</button>
            <button style={{padding:'15px 25px',border:'none',margin:'15px',cursor:'pointer',transition: '0.3s',borderRadius:'50%'}}>Explore Courses</button>
        </section>
        
        </body>
        </html>
    );
}