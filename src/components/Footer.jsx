import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">✈</span>
            <span className="font-display text-lg font-bold text-white">WanderWings</span>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Domestic and international travel packages, handcrafted itineraries and dependable ground support.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/domestic" className="hover:text-brand-light">Domestic Packages</Link></li>
            <li><Link to="/international" className="hover:text-brand-light">International Packages</Link></li>
            <li><Link to="/transport-enquiry" className="hover:text-brand-light">Transport Enquiry</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li>hello@wanderwings.example</li>
            <li>+91 98765 43210</li>
            <li>Mumbai, Maharashtra, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} WanderWings Travel. All rights reserved.
      </div>
    </footer>
  )
}
