import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

const CivicServices = () => {
  const [selectedService, setSelectedService] = useState(null);

  const civicServices = [
    {
      id: 1,
      title: "Business Registration",
      description: "Register your MSME with government authorities",
      category: "Government Services",
      status: "Available",
      estimatedTime: "3-5 business days",
      icon: "🏢"
    },
    {
      id: 2,
      title: "Tax Registration (GST)",
      description: "Apply for GST registration online",
      category: "Tax Services",
      status: "Available",
      estimatedTime: "1-2 business days",
      icon: "📊"
    },
    {
      id: 3,
      title: "Trade License Application",
      description: "Apply for municipal trade license",
      category: "Licenses",
      status: "Available",
      estimatedTime: "7-10 business days",
      icon: "📋"
    },
    {
      id: 4,
      title: "Environmental Clearance",
      description: "Apply for environmental compliance certificate",
      category: "Environmental",
      status: "Available",
      estimatedTime: "15-20 business days",
      icon: "🌱"
    },
    {
      id: 5,
      title: "Government Schemes",
      description: "Browse and apply for MSME government schemes",
      category: "Financial Aid",
      status: "Available",
      estimatedTime: "Varies",
      icon: "💰"
    },
    {
      id: 6,
      title: "Community Forum",
      description: "Connect with local business community",
      category: "Community",
      status: "Active",
      estimatedTime: "Instant",
      icon: "🤝"
    }
  ];

  const governmentSchemes = [
    {
      name: "Prime Minister's Employment Generation Programme (PMEGP)",
      description: "Credit linked subsidy for new enterprises",
      eligibility: "Above 18 years, minimum 8th pass",
      subsidy: "15-35% of project cost"
    },
    {
      name: "Stand-Up India Scheme",
      description: "Bank loans for SC/ST and Women entrepreneurs",
      eligibility: "SC/ST/Women entrepreneurs",
      subsidy: "₹10 lakh to ₹1 crore loan"
    },
    {
      name: "Mudra Yojana",
      description: "Micro financing for small businesses",
      eligibility: "Non-corporate small business",
      subsidy: "Up to ₹10 lakh loan"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            MSME Civic Services Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bridging the gap between small businesses and government services. 
            Access licenses, permits, schemes, and community resources all in one place.
          </p>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">1,248</div>
              <div className="text-blue-800">Businesses Registered</div>
            </CardContent>
          </Card>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">₹2.4Cr</div>
              <div className="text-green-800">Loans Facilitated</div>
            </CardContent>
          </Card>
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">156</div>
              <div className="text-purple-800">Licenses Issued</div>
            </CardContent>
          </Card>
          <Card className="bg-orange-50 border-orange-200">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">89%</div>
              <div className="text-orange-800">Satisfaction Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Services Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {civicServices.map((service) => (
              <Card 
                key={service.id} 
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedService(service)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="text-4xl">{service.icon}</div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      service.status === 'Available' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {service.status}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-3">{service.description}</p>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{service.category}</span>
                    <span>{service.estimatedTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Government Schemes */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Government Schemes for MSMEs</h2>
          <div className="space-y-4">
            {governmentSchemes.map((scheme, index) => (
              <Card key={index} className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{scheme.name}</h3>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700">
                      Apply Now
                    </button>
                  </div>
                  <p className="text-gray-600 mb-3">{scheme.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Eligibility: </span>
                      <span className="text-gray-600">{scheme.eligibility}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Benefit: </span>
                      <span className="text-gray-600">{scheme.subsidy}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <span className="mr-2">📢</span>
                Community Announcements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-l-yellow-400 pl-4">
                  <h4 className="font-medium">New GST Rate Changes</h4>
                  <p className="text-sm text-gray-600">Updated tax rates effective from next month</p>
                  <span className="text-xs text-gray-500">2 days ago</span>
                </div>
                <div className="border-l-4 border-l-green-400 pl-4">
                  <h4 className="font-medium">Digital Marketing Workshop</h4>
                  <p className="text-sm text-gray-600">Free workshop for MSME owners on Feb 15th</p>
                  <span className="text-xs text-gray-500">1 week ago</span>
                </div>
                <div className="border-l-4 border-l-blue-400 pl-4">
                  <h4 className="font-medium">Export Promotion Scheme</h4>
                  <p className="text-sm text-gray-600">New incentives for export-oriented businesses</p>
                  <span className="text-xs text-gray-500">2 weeks ago</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <span className="mr-2">📊</span>
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="font-medium">Track Application Status</div>
                  <div className="text-sm text-gray-600">Check your pending applications</div>
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="font-medium">Schedule Consultation</div>
                  <div className="text-sm text-gray-600">Book a meeting with business advisor</div>
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="font-medium">Join Community Forum</div>
                  <div className="text-sm text-gray-600">Connect with other business owners</div>
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="font-medium">Download Certificates</div>
                  <div className="text-sm text-gray-600">Access your approved documents</div>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CivicServices;
