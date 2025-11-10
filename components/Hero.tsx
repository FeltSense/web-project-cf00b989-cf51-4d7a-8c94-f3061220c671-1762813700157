export default function Hero() {
  return (
    <section className="relative min-h-screen bg-slate-900 overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-600/5 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-24 md:py-32">
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Content Column */}
      <div className="text-left animate-fade-in">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-8">
          <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-teal-300">Trusted by 2,500+ organizations worldwide</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 md:mb-8">
          Solutions That
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
            Include Everyone
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-2xl mb-8 md:mb-10 leading-relaxed">
          Comprehensive business solutions designed for modern teams. From strategy to execution, we bring clarity to complexity and results to your vision.
        </p>

        {/* Key Benefits */}
        <div className="flex flex-col gap-3 mb-8 md:mb-10">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-teal-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-gray-300 text-lg">Seamless integration with your existing workflow</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-teal-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-gray-300 text-lg">Enterprise-grade security and compliance</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-teal-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-gray-300 text-lg">24/7 dedicated support from real experts</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 md:mb-16">
          <button className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
            Start Free Trial
          </button>
          <button className="px-8 py-4 border-2 border-white/20 text-white hover:bg-white/10 text-lg font-semibold rounded-lg backdrop-blur-sm transition-all duration-200">
            Schedule Demo
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 md:gap-12 pt-8 border-t border-white/10">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">99.9%</div>
            <div className="text-sm text-gray-400">Uptime SLA</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">2.5k+</div>
            <div className="text-sm text-gray-400">Active Clients</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">4.9/5</div>
            <div className="text-sm text-gray-400">Client Rating</div>
          </div>
        </div>
      </div>

      {/* Image Column */}
      <div className="relative lg:block animate-fade-in delay-200">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop"
            alt="Professional team collaborating in modern office environment"
            width={1600}
            height={900}
            className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
        </div>

        {/* Floating Stats Card */}
        <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-2xl p-6 backdrop-blur-sm animate-fade-in delay-500 hidden md:block">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">156%</div>
              <div className="text-sm text-gray-600">Average ROI</div>
            </div>
          </div>
        </div>

        {/* Floating Trust Badge */}
        <div className="absolute -top-6 -right-6 bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-2xl p-4 animate-fade-in delay-700 hidden lg:block">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 bg-teal-400 rounded-full border-2 border-slate-800"></div>
              <div className="w-8 h-8 bg-blue-400 rounded-full border-2 border-slate-800"></div>
              <div className="w-8 h-8 bg-purple-400 rounded-full border-2 border-slate-800"></div>
            </div>
            <div>
              <div className="text-sm font-semibold text-white">2,500+</div>
              <div className="text-xs text-gray-400">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Trusted By Logos */}
    <div className="mt-24 md:mt-32 animate-fade-in delay-1000">
      <p className="text-center text-sm text-gray-500 mb-8 uppercase tracking-wider">Trusted by industry leaders</p>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50">
        <div className="text-2xl font-bold text-white">ACME</div>
        <div className="text-2xl font-bold text-white">TechCorp</div>
        <div className="text-2xl font-bold text-white">Innovate</div>
        <div className="text-2xl font-bold text-white">GlobalCo</div>
        <div className="text-2xl font-bold text-white">FutureLabs</div>
      </div>
    </div>
  </div>
</section>
  );
}