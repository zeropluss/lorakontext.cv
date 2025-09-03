import Link from 'next/link';
import { Scale, FileText, AlertCircle, UserCheck } from 'lucide-react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-12">
            <Scale className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
            <p className="text-lg text-gray-600">
              Last updated: January 1, 2025
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceptance of Terms</h2>
            <p className="text-gray-700 mb-6">
              By accessing and using LoRA Kontext website and services, you acknowledge that you have read, 
              understood, and agree to be bound by these Terms of Service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Service Description</h2>
            <p className="text-gray-700 mb-4">LoRA Kontext provides:</p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Educational content about LoRA (Low-Rank Adaptation) techniques</li>
              <li>Interactive AI model demonstrations and tools</li>
              <li>Context window optimization resources</li>
              <li>Community forums and discussions</li>
              <li>Research papers and technical documentation</li>
            </ul>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-6">
              <div className="flex items-center mb-2">
                <UserCheck className="w-6 h-6 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold text-blue-900">User Obligations</h3>
              </div>
              <p className="text-blue-800">
                Users must provide accurate information, respect intellectual property rights, 
                and use our services for lawful purposes only.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Use License</h2>
            <p className="text-gray-700 mb-6">
              Permission is granted to temporarily access and use our tools and educational materials 
              for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-6">
              <div className="flex items-center mb-2">
                <AlertCircle className="w-6 h-6 text-red-600 mr-2" />
                <h3 className="text-lg font-semibold text-red-900">Prohibited Uses</h3>
              </div>
              <p className="text-red-800 mb-2">You may not:</p>
              <ul className="list-disc pl-6 text-red-800">
                <li>Modify or copy the materials</li>
                <li>Use the materials for commercial purposes</li>
                <li>Reverse engineer our software or algorithms</li>
                <li>Upload malicious content or attempt to gain unauthorized access</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
            <p className="text-gray-700 mb-6">
              The service and its original content, features, and functionality are owned by LoRA Kontext 
              and are protected by international copyright, trademark, patent, trade secret, and other 
              intellectual property laws.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimer</h2>
            <p className="text-gray-700 mb-6">
              The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, 
              this Company excludes all representations, warranties, conditions, and terms relating to this website 
              and the use of this website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy Policy</h2>
            <p className="text-gray-700 mb-6">
              Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, 
              to understand our practices.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Termination</h2>
            <p className="text-gray-700 mb-6">
              We may terminate or suspend your account and bar access to the Service immediately, without prior notice 
              or liability, under our sole discretion, for any reason whatsoever, including without limitation 
              if you breach the Terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to Terms</h2>
            <p className="text-gray-700 mb-6">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, 
              we will provide at least 30 days notice prior to any new terms taking effect.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about these Terms, please contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-gray-700">
                <strong>Email:</strong> legal@lorakontext.cv<br />
                <strong>Website:</strong> https://lorakontext.cv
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