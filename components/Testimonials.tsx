export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
  <div className="max-w-7xl mx-auto">
    {/* Section Header */}
    <div className="text-center mb-16 md:mb-20">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-full mb-6">
        <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        <span className="text-sm font-semibold text-teal-700 tracking-wide">CLIENT SUCCESS STORIES</span>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
        Trusted by Forward-Thinking
        <span className="block mt-2 bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
          Organizations
        </span>
      </h2>
      <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
        Real results from real clients. See how we have helped businesses transform their operations and achieve measurable growth.
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
      
      {/* Testimonial 1 - Operations Director */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg"
            alt="Michael Chen"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-teal-100"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</span>
            </div>
            <h3 className="font-bold text-slate-900">Michael Chen</h3>
            <p className="text-sm text-slate-600">Operations Director</p>
            <p className="text-sm text-slate-500">TechFlow Solutions</p>
          </div>
        </div>
        <blockquote className="text-base md:text-lg text-slate-700 leading-relaxed italic">
          "We reduced our project delivery time by 40% within the first quarter. The workflow automation they implemented eliminated bottlenecks we did not even know existed. Our team is now handling 3x more projects with the same headcount."
        </blockquote>
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all">
            <span>Read full case study</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Testimonial 2 - Marketing VP */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2017/08/01/08/29/woman-2563491_1280.jpg"
            alt="Sarah Martinez"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-teal-100"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</span>
            </div>
            <h3 className="font-bold text-slate-900">Sarah Martinez</h3>
            <p className="text-sm text-slate-600">VP of Marketing</p>
            <p className="text-sm text-slate-500">GrowthLab Inc</p>
          </div>
        </div>
        <blockquote className="text-base md:text-lg text-slate-700 leading-relaxed italic">
          "Our lead conversion rate jumped from 12% to 34% after implementing their customer journey optimization. The data analytics dashboard gives us real-time insights that have completely transformed how we allocate our marketing budget."
        </blockquote>
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all">
            <span>Read full case study</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Testimonial 3 - CEO */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2016/11/29/03/35/girl-1867092_1280.jpg"
            alt="Jennifer Park"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-teal-100"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</span>
            </div>
            <h3 className="font-bold text-slate-900">Jennifer Park</h3>
            <p className="text-sm text-slate-600">CEO & Founder</p>
            <p className="text-sm text-slate-500">Nexus Ventures</p>
          </div>
        </div>
        <blockquote className="text-base md:text-lg text-slate-700 leading-relaxed italic">
          "They helped us scale from 15 to 75 employees without losing our company culture. Their organizational framework and communication systems kept everyone aligned during rapid growth. We hit our 3-year revenue goals in just 18 months."
        </blockquote>
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all">
            <span>Read full case study</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Testimonial 4 - Finance Director */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2015/01/08/18/29/entrepreneur-593358_1280.jpg"
            alt="David Thompson"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-teal-100"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</span>
            </div>
            <h3 className="font-bold text-slate-900">David Thompson</h3>
            <p className="text-sm text-slate-600">Finance Director</p>
            <p className="text-sm text-slate-500">Meridian Capital</p>
          </div>
        </div>
        <blockquote className="text-base md:text-lg text-slate-700 leading-relaxed italic">
          "The financial forecasting model they built saved us from a potential cash flow crisis. We now have 6-month visibility into our finances with 95% accuracy. Their system flagged a vendor billing error that saved us $47,000 annually."
        </blockquote>
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all">
            <span>Read full case study</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Testimonial 5 - Product Manager */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2016/11/21/14/53/man-1845814_1280.jpg"
            alt="Alex Rivera"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-teal-100"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</span>
            </div>
            <h3 className="font-bold text-slate-900">Alex Rivera</h3>
            <p className="text-sm text-slate-600">Senior Product Manager</p>
            <p className="text-sm text-slate-500">CloudSync Technologies</p>
          </div>
        </div>
        <blockquote className="text-base md:text-lg text-slate-700 leading-relaxed italic">
          "Our product launch went from concept to market in 4 months instead of the usual 9. Their agile framework and sprint planning tools kept our distributed team synchronized across 3 time zones. Customer satisfaction scores increased by 28 points."
        </blockquote>
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all">
            <span>Read full case study</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Testimonial 6 - HR Director */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2017/08/06/12/52/woman-2592247_1280.jpg"
            alt="Rachel Foster"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-teal-100"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</span>
            </div>
            <h3 className="font-bold text-slate-900">Rachel Foster</h3>
            <p className="text-sm text-slate-600">HR Director</p>
            <p className="text-sm text-slate-500">Innovate Group</p>
          </div>
        </div>
        <blockquote className="text-base md:text-lg text-slate-700 leading-relaxed italic">
          "Employee turnover dropped from 23% to 8% after implementing their engagement platform. The onboarding automation reduced new hire ramp-up time by 3 weeks. Our Glassdoor rating went from 3.2 to 4.6 stars in just 6 months."
        </blockquote>
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all">
            <span>Read full case study</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-16 md:mt-20 text-center">
      <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-teal-50 to-blue-50 p-8 rounded-2xl border border-teal-100">
        <div className="flex -space-x-3">
          <img src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg" alt="Client" className="w-12 h-12 rounded-full border-2 border-white object-cover" />
          <img src="https://cdn.pixabay.com/photo/2017/08/01/08/29/woman-2563491_1280.jpg" alt="Client" className="w-12 h-12 rounded-full border-2 border-white object-cover" />
          <img src="https://cdn.pixabay.com/photo/2016/11/29/03/35/girl-1867092_1280.jpg" alt="Client" className="w-12 h-12 rounded-full border-2 border-white object-cover" />
          <img src="https://cdn.pixabay.com/photo/2015/01/08/18/29/entrepreneur-593358_1280.jpg" alt="Client" className="w-12 h-12 rounded-full border-2 border-white object-cover" />
          <div className="w-12 h-12 rounded-full border-2 border-white bg-teal-600 flex items-center justify-center">
            <span className="text-white text-sm font-bold">+50</span>
          </div>
        </div>
        <div className="text-left">
          <p className="text-slate-900 font-semibold text-lg">Join 50+ successful organizations</p>
          <p className="text-slate-600 text-sm">Ready to transform your business? Let us show you how.</p>
        </div>
        <button className="px-8 py-3 bg-gradient-to-r from-teal-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 whitespace-nowrap">
          Start Your Journey
        </button>
      </div>
    </div>
  </div>
</section>
  );
}