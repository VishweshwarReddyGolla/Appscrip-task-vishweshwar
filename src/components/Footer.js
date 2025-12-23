export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>Appscrip</h4>
          <p>Building modern e-commerce experiences.</p>
        </div>
        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li><a href="/support">Support</a></li>
            <li><a href="/shipping">Shipping</a></li>
            <li><a href="/returns">Returns</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Newsletter</h4>
          <form onSubmit={(e)=>e.preventDefault()}>
            <label htmlFor="newsletter" className="sr-only">Email</label>
            <input id="newsletter" type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© {new Date().getFullYear()} Appscrip</div>
        <div className="payments">Visa • MasterCard • PayPal</div>
      </div>
    </footer>
  );
}
