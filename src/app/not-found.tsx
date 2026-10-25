import Link from "next/link";

export default function NotFound() {
  const popularLinks = [
    { href: "/converter/inches-to-feet/", icon: "📏", label: "Inches to Feet Converter" },
    { href: "/converter/cm-to-feet/", icon: "📐", label: "CM to Feet & Inches" },
    { href: "/converter/cm-to-inches/", icon: "🔄", label: "CM to Inches Converter" },
    { href: "/calculator/room-square-footage/", icon: "📐", label: "Room Square Footage Calculator" },
    { href: "/tools/2d-room-layout-planner/", icon: "🏠", label: "2D Room Layout Planner" },
    { href: "/dimensions/standard-bedroom-size/", icon: "🛏️", label: "Standard Bedroom Sizes" },
    { href: "/dimensions/small-bathroom-dimensions/", icon: "🚿", label: "Bathroom Dimensions Guide" },
    { href: "/dimensions/bedroom-tv-size/", icon: "📺", label: "Bedroom TV Size Guide" },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24 text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 text-3xl font-extrabold mb-6">
        404
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
        Page Not Found
      </h1>
      <p className="text-base text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
        Sorry, we couldn&apos;t find the page or calculator you were looking for. It may have moved or no longer exists.
      </p>

      <div className="mb-10 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
        >
          <span>← Back to SizeRule Homepage</span>
        </Link>
      </div>

      <div className="border-t border-slate-200 pt-8 text-left">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 text-center">
          Or Try One of Our Popular Calculators & Converters
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {popularLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 hover:border-blue-300 hover:bg-blue-50/40 transition-all text-sm font-medium text-slate-800"
            >
              <span className="text-lg">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
