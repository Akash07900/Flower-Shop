const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-glass">
        <h2>Contact Us 📞</h2>
        <p>Email: flowershop@gmail.com</p>
        <p>Phone: +91 98765 43210</p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
