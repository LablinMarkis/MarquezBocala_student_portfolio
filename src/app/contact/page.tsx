export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-10">Get In Touch</h2>
      <div className="bg-white p-8 rounded-xl shadow-md">
        <div className="space-y-4 text-lg">
          <p><strong>Email:</strong> lovelynmarquez5@gmail.com / bocalafrancinemae18@gmail.com</p>
          <p><strong>Mobile:</strong> +63 9851447646</p>
          <p><strong>GitHub:</strong> <a href="https://github.com/yourusername" target="_blank" className="text-blue-600 hover:underline">LablinMarkis / FrancineBocala</a></p>
          <p><strong>Facebook:</strong> <a href="#" target="_blank" className="text-blue-600 hover:underline">Francine Bocala / Lovelyn Marquez</a></p>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-semibold mb-4">Send a Message</h3>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" required />
            <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" required />
            <textarea rows={4} placeholder="Your Message" className="w-full p-3 border rounded" required></textarea>
            <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}