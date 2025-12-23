export default function Contact(){
  return (
    <main className="page-hero" style={{padding:'2rem'}}>
      <section className="section-card" style={{maxWidth:720, margin:'0 auto'}}>
        <h1>Contact Us</h1>
        <p style={{color:'#374151'}}>Have a question or feedback? Send us a message and we'll get back to you.</p>

        <form className="contact-form" style={{marginTop:12}} onSubmit={(e)=>e.preventDefault()}>
          <label style={{display:'block', marginBottom:6}}>Name</label>
          <input type="text" placeholder="Your name" />

          <label style={{display:'block', margin:'12px 0 6px'}}>Email</label>
          <input type="email" placeholder="you@example.com" />

          <label style={{display:'block', margin:'12px 0 6px'}}>Message</label>
          <textarea rows="5" placeholder="Write your message here..." />

          <div style={{marginTop:12}}>
            <button className="cta">Send message</button>
          </div>
        </form>

        <div style={{marginTop:18, color:'#374151'}}>
          <h4>Other ways to reach us</h4>
          <p>Email: support@appscripstore.example</p>
          <p>Phone: +1 (555) 555-5555</p>
        </div>
      </section>
    </main>
  );
}
