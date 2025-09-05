import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const FAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const faqCategories = [
    {
      name: 'Getting Started',
      items: [
        {
          question: 'How do I create my first project?',
          answer: 'Navigate to the Projects page and click the "New Project" button. Fill in the project details, add team members, and set your timeline. You can start adding tasks immediately after creation.'
        },
        {
          question: 'How do I invite team members?',
          answer: 'Go to the Users page and click "Invite User". Enter their email address, select their role, and they\'ll receive an invitation email to join your workspace.'
        },
        {
          question: 'What are the different user roles?',
          answer: 'We have three roles: Admin (full access), Manager (project management and team oversight), and User (task execution and basic project access).'
        }
      ]
    },
    {
      name: 'Account & Billing',
      items: [
        {
          question: 'How do I upgrade my plan?',
          answer: 'Visit the Pricing page and select your desired plan. You can upgrade at any time, and changes will be prorated on your next billing cycle.'
        },
        {
          question: 'Can I cancel my subscription?',
          answer: 'Yes, you can cancel anytime from your Account Settings. Your access will continue until the end of your current billing period.'
        },
        {
          question: 'Do you offer refunds?',
          answer: 'We offer a 30-day money-back guarantee for annual plans. Monthly subscriptions are not eligible for refunds, but you can cancel anytime.'
        }
      ]
    },
    {
      name: 'Features & Functionality',
      items: [
        {
          question: 'How do I export my data?',
          answer: 'You can export your data from the Analytics page using the Export button. We support CSV and PDF formats for reports and data tables.'
        },
        {
          question: 'Is there a mobile app?',
          answer: 'Currently, we offer a fully responsive web application that works great on mobile devices. A dedicated mobile app is in development.'
        },
        {
          question: 'Can I integrate with other tools?',
          answer: 'Yes, we offer integrations with popular tools like Slack, Google Calendar, and Zapier. Enterprise plans include custom integration options.'
        }
      ]
    },
    {
      name: 'Security & Privacy',
      items: [
        {
          question: 'How secure is my data?',
          answer: 'We use enterprise-grade security with AES-256 encryption, regular security audits, and SOC 2 Type II compliance. Your data is stored in secure, redundant data centers.'
        },
        {
          question: 'Can I enable two-factor authentication?',
          answer: 'Yes, 2FA is available for all plans. You can enable it in your Profile settings using an authenticator app like Google Authenticator or Authy.'
        },
        {
          question: 'Who has access to my data?',
          answer: 'Only you and your invited team members have access to your workspace data. Our staff can only access data for support purposes with your explicit permission.'
        }
      ]
    }
  ];

  const allItems = faqCategories.flatMap((category, categoryIndex) =>
    category.items.map((item, itemIndex) => ({
      ...item,
      categoryIndex,
      itemIndex,
      globalIndex: categoryIndex * 100 + itemIndex
    }))
  );

  const filteredItems = searchTerm
    ? allItems.filter(item =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allItems;

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <HelpCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Find answers to common questions about using our platform
        </p>
      </div>

      {/* Search */}
      <Card>
        <Input
          placeholder="Search for answers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon={<Search size={16} />}
        />
      </Card>

      {/* FAQ Items */}
      {searchTerm ? (
        /* Search Results */
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Search Results ({filteredItems.length})
          </h3>
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div key={item.globalIndex} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                <button
                  onClick={() => toggleItem(item.globalIndex)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {item.question}
                  </h4>
                  {openItems.includes(item.globalIndex) ? (
                    <ChevronUp className="text-gray-400 flex-shrink-0" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                  )}
                </button>
                {openItems.includes(item.globalIndex) && (
                  <div className="mt-3 text-gray-600 dark:text-gray-400">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      ) : (
        /* Categories */
        <div className="space-y-6">
          {faqCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex}>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {category.name}
              </h3>
              <div className="space-y-4">
                {category.items.map((item, itemIndex) => {
                  const globalIndex = categoryIndex * 100 + itemIndex;
                  return (
                    <div key={itemIndex} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                      <button
                        onClick={() => toggleItem(globalIndex)}
                        className="w-full flex items-center justify-between text-left"
                      >
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {item.question}
                        </h4>
                        {openItems.includes(globalIndex) ? (
                          <ChevronUp className="text-gray-400 flex-shrink-0" size={20} />
                        ) : (
                          <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                        )}
                      </button>
                      {openItems.includes(globalIndex) && (
                        <div className="mt-3 text-gray-600 dark:text-gray-400">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Contact Support */}
      <Card className="text-center bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
        <div className="py-8">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Can't find the answer you're looking for? Please chat with our friendly team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button>
              Contact Support
            </Button>
            <Button variant="outline">
              Schedule Demo
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FAQ;