const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-neutral text-neutral-content p-4 z-50 shadow-lg">
      <div className="footer sm:footer-horizontal justify-between">

        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
        </nav>

        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
        </nav>

        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms</a>
          <a className="link link-hover">Privacy</a>
        </nav>

      </div>
    </footer>
  );
};

export default Footer;