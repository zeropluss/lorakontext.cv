import Link from 'next/link';
import { Shield, Eye, Database, Users } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-600">
              Last updated: January 1, 2025
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
            <p className="text-gray-700 mb-6">
              At LoRA Kontext, we collect information you provide directly to us and information we collect automatically when you use our services.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <Eye className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold mb-2">Personal Information</h3>
                <p className="text-sm text-gray-600">Email addresses, usernames, and profile information when you create an account.</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <Database className="w-8 h-8 text-purple-600 mb-3" />
                <h3 className="font-semibold mb-2">Usage Data</h3>
                <p className="text-sm text-gray-600">Information about how you interact with our tools and services.</p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <Users className="w-8 h-8 text-green-600 mb-3" />
                <h3 className="font-semibold mb-2">Device Information</h3>
                <p className="text-sm text-gray-600">Browser type, operating system, and device identifiers.</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use the collected information to:</p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Provide and improve our AI training tools and services</li>
              <li>Communicate with you about updates and new features</li>
              <li>Analyze usage patterns to enhance user experience</li>
              <li>Comply with legal obligations and protect our rights</li>
              <li>Prevent fraud and ensure service security</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Google AdSense and Cookies</h2>
            <p className="text-gray-700 mb-4">
              We use Google AdSense to display advertisements on our website. Google may use cookies to serve ads based on your visits to our site and other sites on the Internet. These cookies enable Google and its partners to serve ads based on your visit to our sites and/or other sites on the Internet.
            </p>
            <p className="text-gray-700 mb-6">
              You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" className="text-indigo-600 hover:text-indigo-800">Google Ads Settings</a>.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Services</h2>
            <p className="text-gray-700 mb-4">Our website integrates with several third-party services:</p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li><strong>HuggingFace Spaces:</strong> For AI model demonstrations and interactive tools</li>
              <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
              <li><strong>PageView Analytics:</strong> For tracking website usage and optimization</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
            <p className="text-gray-700 mb-6">
              We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <p className="text-gray-700 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Access and receive a copy of your personal data</li>
              <li>Rectify inaccurate personal data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Data portability</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Children&apos;s Privacy</h2>
            <p className="text-gray-700 mb-6">
              Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page with an updated revision date.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about this privacy policy, please contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-gray-700">
                <strong>Email:</strong> privacy@lorakontext.cv<br />
                <strong>Website:</strong> https://lorakontext.cv<br />
                <strong>Address:</strong> LoRA Kontext Privacy Office
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/" 
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}