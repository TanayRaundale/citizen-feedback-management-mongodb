import React, { useState } from 'react';
import { ChevronDown, Users, MessageSquare, Shield, Phone, Mail, MapPin, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate} from 'react-router-dom';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('services');
    const Navigate = useNavigate();
  const services = [
    {
      icon: MessageSquare,
      title: "Submit Complaints",
      description: "Report issues like broken infrastructure, sanitation problems, or public service concerns",
      color: "from-blue-500 to-indigo-600",
      bgColor: "from-blue-50 to-indigo-50"
    },
    {
      icon: CheckCircle,
      title: "Track Status",
      description: "Monitor real-time updates on your submissions with detailed progress tracking",
      color: "from-emerald-500 to-teal-600",
      bgColor: "from-emerald-50 to-teal-50"
    },
    {
      icon: Users,
      title: "Community Forum",
      description: "Engage with fellow citizens, share experiences and collaborate on local initiatives",
      color: "from-purple-500 to-pink-600",
      bgColor: "from-purple-50 to-pink-50"
    },
    {
      icon: Shield,
      title: "Anonymous Reporting",
      description: "Submit sensitive feedback securely with complete privacy protection guaranteed",
      color: "from-orange-500 to-red-600",
      bgColor: "from-orange-50 to-red-50"
    }
  ];

  const stats = [
    { number: "50K+", label: "Citizens Registered" },
    { number: "25K+", label: "Issues Resolved" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "24/7", label: "System Availability" }
  ];

  const ScrollToSection = ({ sectionId, children }) => {
    const handleClick = () => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };
    return <span onClick={handleClick} className="cursor-pointer">{children}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">CitizenVoice</h1>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <ScrollToSection sectionId="services">
                <span className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Services</span>
              </ScrollToSection>
              <ScrollToSection sectionId="about">
                <span className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">About</span>
              </ScrollToSection>
              <ScrollToSection sectionId="contact">
                <span className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Contact</span>
              </ScrollToSection>
            </div>

         
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Voice,
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800"> Our Priority</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Empowering citizens to shape their community through transparent, efficient feedback management. 
              Connect directly with local authorities and track real change.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button className="group relative px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl hover:from-blue-700 hover:to-blue-800 transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-blue-500/25" onClick={() => Navigate('/userlogin')}>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="relative flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold">Citizen Portal</div>
                    <div className="text-sm text-blue-100">Submit & Track Feedback</div>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </button>
              
              <button className="group relative px-10 py-5 bg-white/90 backdrop-blur-sm text-blue-700 border-2 border-blue-300 rounded-2xl hover:bg-blue-50 hover:border-blue-400 transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-blue-500/15" onClick={() => Navigate('/adminlogin')}>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Shield className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold">Admin Dashboard</div>
                    <div className="text-sm text-blue-500">Manage & Respond</div>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-br from-gray-50 via-blue-50/30 to-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <MessageSquare className="w-4 h-4 mr-2" />
              Our Services
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Citizen Solutions</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Empowering citizens with intuitive tools for effective communication, transparency, and community engagement
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className={`group relative p-8 bg-gradient-to-br ${service.bgColor} rounded-3xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 overflow-hidden`}>
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Floating particles effect */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-white/10 to-white/5 rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                  <div className="absolute bottom-8 left-8 w-16 h-16 bg-gradient-to-br from-white/10 to-white/5 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">{service.title}</h4>
                    <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-colors">{service.description}</p>
                    
                    {/* Hover arrow */}
                    <div className="mt-6 flex items-center text-gray-600 group-hover:text-gray-800 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                      <span className="font-medium mr-2">Learn More</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold text-white mb-6">About CitizenVoice</h3>
              <p className="text-blue-100 text-lg leading-relaxed mb-6">
                CitizenVoice is a cutting-edge digital platform that transforms how citizens interact with their local government. 
                Our mission is to create transparent, efficient, and responsive governance through technology.
              </p>
              <p className="text-blue-100 text-lg leading-relaxed mb-8">
                Built with modern web technologies and designed with user experience in mind, we ensure that every citizen's 
                voice is heard and every concern is addressed promptly.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-blue-200" />
                  <span className="text-white font-medium">Transparent Process</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-blue-200" />
                  <span className="text-white font-medium">Real-time Updates</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">System Reliability</span>
                    <span className="text-blue-200">99.9%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-white rounded-full h-2" style={{width: '99.9%'}}></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">User Satisfaction</span>
                    <span className="text-blue-200">98%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-white rounded-full h-2" style={{width: '98%'}}></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">Response Rate</span>
                    <span className="text-blue-200">95%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-white rounded-full h-2" style={{width: '95%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions or need support? We're here to help you make the most of CitizenVoice
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 text-center group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Phone Support</h4>
              <p className="text-gray-600 mb-4">Available 24/7 for urgent issues</p>
              <p className="text-blue-600 font-semibold text-lg">+1 (555) 123-4567</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 text-center group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Email Support</h4>
              <p className="text-gray-600 mb-4">Response within 4 hours</p>
              <p className="text-blue-600 font-semibold text-lg">support@citizenvoice.gov</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 text-center group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Visit Us</h4>
              <p className="text-gray-600 mb-4">Mon-Fri, 9AM-5PM</p>
              <p className="text-blue-600 font-semibold">123 Government Plaza<br />City Hall, Suite 456</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">CitizenVoice</h3>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                Empowering communities through transparent governance and citizen engagement. 
                Your feedback shapes our future.
              </p>
              <div className="flex space-x-4">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-gray-400 ml-2">Trusted by thousands</span>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><ScrollToSection sectionId="services"><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Services</span></ScrollToSection></li>
                <li><ScrollToSection sectionId="about"><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">About Us</span></ScrollToSection></li>
                <li><ScrollToSection sectionId="contact"><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Contact</span></ScrollToSection></li>
                <li><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Access Portal</h4>
              <ul className="space-y-3">
                <li><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Citizen Login</span></li>
                <li><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Admin Portal</span></li>
                <li><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Help Center</span></li>
                <li><span className="text-gray-400 hover:text-white transition-colors cursor-pointer">System Status</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2025 CitizenVoice. All rights reserved. Building better communities together.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}