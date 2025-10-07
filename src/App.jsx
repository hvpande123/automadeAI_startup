import React from 'react'

const services = [
  { title: 'GenAI Solutions', desc: 'Chatbots, RAG systems and agentic AI tailored to your workflow.' },
  { title: 'Machine Learning', desc: 'Predictive maintenance, forecasting and anomaly detection.' },
  { title: 'Statistical Modeling', desc: 'Demand forecasting, risk analysis and decision support.' },
  { title: 'Workflow Automation', desc: 'n8n, Make, Zapier automations that save time and reduce manual work.' },
]

const projects = [
  { title: 'AI Chatbot for Customer Queries', tag: 'GenAI / RAG', problem: 'High support costs.', solution: 'LangChain + RAG chatbot handling 70% queries.', outcome: '~50% reduction in support load ($40k/yr).' },
  { title: 'Predictive Maintenance System', tag: 'ML / Time Series', problem: 'Unexpected breakdowns.', solution: 'Predict failures 7 days ahead.', outcome: '25% downtime reduction ($120k/yr).' },
  { title: 'Demand Forecasting Model', tag: 'Statistical Modelling', problem: 'Overstock & stockouts.', solution: 'Forecasting via Prophet.', outcome: '18% lower storage cost.' },
  { title: 'Automation for Marketing Agency', tag: 'Automation', problem: 'Manual lead handling.', solution: 'Zapier workflow automation.', outcome: 'Saved 10 hrs/week per employee.' },
]

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">A</div>
            <div>
              <h1 className="text-lg font-semibold">AutoMade AI</h1>
              <p className="text-xs text-gray-500">AI & Automation for Funded Startups</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-indigo-600">Services</a>
            <a href="#projects" className="hover:text-indigo-600">Projects</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#contact" className="text-white bg-indigo-600 px-4 py-2 rounded-md">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              We <span className="text-indigo-600">automate what matters most</span> — leveraging the power of AI.
            </h2>
            <p className="mt-6 text-gray-600 max-w-xl">
              AutoMade AI builds GenAI, ML, and automation solutions tailored to your business workflows — from chatbots and RAG systems to predictive maintenance and automations.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#contact" className="bg-indigo-600 text-white px-5 py-3 rounded-md">Book a Free Call</a>
              <a href="#projects" className="border border-gray-200 px-5 py-3 rounded-md">See Our Work</a>
            </div>
          </div>

          <div className="order-first md:order-last">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200"
              alt="AI workspace"
              className="rounded-xl shadow-lg"
            />
          </div>
        </section>

        <section id="services" className="mt-16">
          <h3 className="text-2xl font-bold">Services</h3>
          <p className="mt-2 text-gray-600">Tailored AI and automation services focused on ROI.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="p-5 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold">{s.title}</h4>
                <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-16">
          <h3 className="text-2xl font-bold">Case Studies</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="p-6 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold text-lg">{p.title}</h4>
                <p className="text-xs text-gray-500 mt-1">{p.tag}</p>
                <p className="mt-3 text-sm"><strong>Problem:</strong> {p.problem}</p>
                <p className="mt-1 text-sm"><strong>Solution:</strong> {p.solution}</p>
                <p className="mt-1 text-sm text-indigo-600"><strong>Impact:</strong> {p.outcome}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="mt-16">
          <h3 className="text-2xl font-bold">About AutoMade AI</h3>
          <p className="mt-4 text-gray-700 max-w-2xl">
            Founded by a data scientist passionate about practical AI that delivers measurable results.
            AutoMade AI helps startups and small businesses transform their workflows with AI-powered automation.
          </p>
        </section>

        <section id="contact" className="mt-16 mb-24">
          <h3 className="text-2xl font-bold">Contact</h3>
          <form className="mt-6 max-w-lg space-y-4">
            <input className="w-full border border-gray-200 rounded-md px-3 py-2" placeholder="Your Name" />
            <input className="w-full border border-gray-200 rounded-md px-3 py-2" placeholder="you@company.com" />
            <textarea rows="5" className="w-full border border-gray-200 rounded-md px-3 py-2" placeholder="Your Message"></textarea>
            <button type="button" className="bg-indigo-600 text-white px-5 py-2 rounded-md">Send Message</button>
          </form>
        </section>
      </main>

      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} AutoMade AI — Built by a Data Scientist
      </footer>
    </div>
  )
}
