export default function Seller(){
  return (
    <main className="page-hero" style={{padding:'2rem'}}>
      <section className="section-card" style={{maxWidth:900, margin:'0 auto', textAlign:'left'}}>
        <h1>Become a Seller</h1>
        <p style={{color:'#374151'}}>Sell your products on Appscrip Store. Reach customers worldwide with a simple onboarding process — set up your listings, manage orders, and grow your business.</p>

        <h3 style={{marginTop:16}}>Benefits</h3>
        <ul style={{marginTop:8, color:'#374151'}}>
          <li>Easy product management and analytics</li>
          <li>Secure payments and order tracking</li>
          <li>Access to marketing tools & promotions</li>
        </ul>

        <div style={{marginTop:18}}>
          <button className="cta">Start selling (UI only)</button>
        </div>
      </section>
    </main>
  );
}
