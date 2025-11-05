import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  Building,
  Users,
  Briefcase,
  Newspaper,
  Target,
  Code,
  Shield,
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import {
  competitorApi,
  peopleApi,
  customerApi,
  newsApi,
  swotApi,
  techStackApi,
  battleCardApi,
  Person,
  Customer,
  NewsArticle,
  TechStack,
  BattleCard,
} from '../api/client';

type TabType = 'overview' | 'people' | 'customers' | 'news' | 'swot' | 'tech-stack' | 'battle-cards';

export default function CompetitorDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const competitorId = parseInt(id || '0');

  const { data: competitor, isLoading } = useQuery({
    queryKey: ['competitor', competitorId],
    queryFn: async () => {
      const response = await competitorApi.get(competitorId);
      return response.data;
    },
    enabled: !!competitorId,
  });

  const deleteMutation = useMutation({
    mutationFn: () => competitorApi.delete(competitorId),
    onSuccess: () => {
      navigate('/');
    },
  });

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${competitor?.name}?`)) {
      deleteMutation.mutate();
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading competitor details...</div>
      </div>
    );
  }

  if (!competitor) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Competitor not found</p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building },
    { id: 'people', label: 'People', icon: Users },
    { id: 'customers', label: 'Customers', icon: Briefcase },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'swot', label: 'SWOT', icon: Target },
    { id: 'tech-stack', label: 'Tech Stack', icon: Code },
    { id: 'battle-cards', label: 'Battle Cards', icon: Shield },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{competitor.name}</h1>
            {competitor.headquarters && (
              <p className="text-gray-500 mt-1">{competitor.headquarters}</p>
            )}
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition"
        >
          Delete Competitor
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`
                    flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition
                    ${
                      isActive
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && <OverviewTab competitor={competitor} />}
          {activeTab === 'people' && <PeopleTab competitorId={competitorId} people={competitor.people} />}
          {activeTab === 'customers' && <CustomersTab competitorId={competitorId} customers={competitor.customers} />}
          {activeTab === 'news' && <NewsTab competitorId={competitorId} articles={competitor.news_articles} />}
          {activeTab === 'swot' && <SWOTTab competitorId={competitorId} swot={competitor.swot} />}
          {activeTab === 'tech-stack' && <TechStackTab competitorId={competitorId} techStack={competitor.tech_stack} />}
          {activeTab === 'battle-cards' && <BattleCardsTab competitorId={competitorId} battleCards={competitor.battle_cards} />}
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ competitor }: { competitor: any }) {
  const formatCurrency = (value?: number) => {
    if (!value) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-500">Employees</p>
            <p className="text-lg font-medium text-gray-900 mt-1">
              {competitor.employees?.toLocaleString() || 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Years in Operation</p>
            <p className="text-lg font-medium text-gray-900 mt-1">
              {competitor.years_in_operation || 'N/A'}
            </p>
          </div>
          {competitor.website && (
            <div>
              <p className="text-sm text-gray-500">Website</p>
              <a
                href={competitor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium text-blue-600 hover:underline mt-1 flex items-center"
              >
                Visit Site
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue (Last 3 Years)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Year 1</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatCurrency(competitor.revenue_year1)}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Year 2</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatCurrency(competitor.revenue_year2)}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Year 3</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatCurrency(competitor.revenue_year3)}
            </p>
          </div>
        </div>
      </div>

      {competitor.description && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
          <p className="text-gray-700">{competitor.description}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <Users className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-900">{competitor.people?.length || 0}</span>
          </div>
          <p className="text-sm text-blue-700 mt-2">People Tracked</p>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <Briefcase className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-green-900">{competitor.customers?.length || 0}</span>
          </div>
          <p className="text-sm text-green-700 mt-2">Customers Listed</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <Code className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-purple-900">{competitor.tech_stack?.length || 0}</span>
          </div>
          <p className="text-sm text-purple-700 mt-2">Technologies</p>
        </div>
      </div>
    </div>
  );
}

function PeopleTab({ competitorId, people }: { competitorId: number; people: Person[] }) {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: Partial<Person> & { competitor_id: number }) => peopleApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
      setShowForm(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => peopleApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      competitor_id: competitorId,
      name: formData.get('name') as string,
      role: formData.get('role') as string,
      title: formData.get('title') as string || undefined,
      status: formData.get('status') as string || 'active',
      tenure_years: formData.get('tenure_years') ? parseFloat(formData.get('tenure_years') as string) : undefined,
      linkedin_url: formData.get('linkedin_url') as string || undefined,
      notes: formData.get('notes') as string || undefined,
    };
    createMutation.mutate(data);
  };

  const roleGroups = {
    'Board Members': people.filter(p => p.role === 'Board Member'),
    'C-Suite': people.filter(p => p.role === 'C-Suite'),
    'Top Line Management': people.filter(p => p.role === 'Top Line Management'),
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Leadership & People</h3>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Person
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Add Person</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input type="text" name="name" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                  <select name="role" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="Board Member">Board Member</option>
                    <option value="C-Suite">C-Suite</option>
                    <option value="Top Line Management">Top Line Management</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input type="text" name="title" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select name="status" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="active">Active</option>
                    <option value="left">Left</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tenure (years)</label>
                  <input type="number" step="0.1" name="tenure_years" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
                  <input type="url" name="linkedin_url" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea name="notes" rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition">Cancel</button>
                <button type="submit" disabled={createMutation.isPending} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
                  {createMutation.isPending ? 'Adding...' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {Object.entries(roleGroups).map(([role, members]) => (
          <div key={role}>
            <h4 className="text-md font-semibold text-gray-800 mb-3">{role}</h4>
            {members.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No {role.toLowerCase()} added yet.</p>
            ) : (
              <div className="space-y-3">
                {members.map((person) => (
                  <div key={person.id} className="bg-gray-50 rounded-lg p-4 flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h5 className="font-medium text-gray-900">{person.name}</h5>
                        {person.status === 'left' && (
                          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Left</span>
                        )}
                      </div>
                      {person.title && <p className="text-sm text-gray-600 mt-1">{person.title}</p>}
                      {person.tenure_years && (
                        <p className="text-sm text-gray-500 mt-1">Tenure: {person.tenure_years} years</p>
                      )}
                      {person.linkedin_url && (
                        <a href={person.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline mt-1 inline-flex items-center">
                          LinkedIn <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      )}
                      {person.notes && <p className="text-sm text-gray-600 mt-2">{person.notes}</p>}
                    </div>
                    <button onClick={() => deleteMutation.mutate(person.id)} className="text-red-600 hover:text-red-800 p-2">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomersTab({ competitorId, customers }: { competitorId: number; customers: Customer[] }) {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: Partial<Customer> & { competitor_id: number }) => customerApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
      setShowForm(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => customerApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      competitor_id: competitorId,
      company_name: formData.get('company_name') as string,
      source_type: formData.get('source_type') as string,
      source_url: formData.get('source_url') as string || undefined,
      description: formData.get('description') as string || undefined,
      sentiment: formData.get('sentiment') as string || undefined,
      sentiment_notes: formData.get('sentiment_notes') as string || undefined,
      industry: formData.get('industry') as string || undefined,
    };
    createMutation.mutate(data);
  };

  const getSentimentColor = (sentiment?: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800';
      case 'negative': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Customers & References</h3>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Add Customer</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
                  <input type="text" name="company_name" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source Type *</label>
                  <select name="source_type" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="case_study">Case Study</option>
                    <option value="advocacy">Advocacy</option>
                    <option value="reference">Reference</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source URL</label>
                  <input type="url" name="source_url" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                  <input type="text" name="industry" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sentiment</label>
                  <select name="sentiment" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Not specified</option>
                    <option value="positive">Positive</option>
                    <option value="neutral">Neutral</option>
                    <option value="negative">Negative</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea name="description" rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sentiment Notes</label>
                  <textarea name="sentiment_notes" rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition">Cancel</button>
                <button type="submit" disabled={createMutation.isPending} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
                  {createMutation.isPending ? 'Adding...' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {customers.length === 0 ? (
        <p className="text-sm text-gray-500 italic">No customers added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {customers.map((customer) => (
            <div key={customer.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h5 className="font-medium text-gray-900">{customer.company_name}</h5>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">{customer.source_type}</span>
                    {customer.sentiment && (
                      <span className={`text-xs px-2 py-1 rounded ${getSentimentColor(customer.sentiment)}`}>
                        {customer.sentiment}
                      </span>
                    )}
                  </div>
                </div>
                <button onClick={() => deleteMutation.mutate(customer.id)} className="text-red-600 hover:text-red-800 p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {customer.industry && <p className="text-sm text-gray-600">Industry: {customer.industry}</p>}
              {customer.description && <p className="text-sm text-gray-700 mt-2">{customer.description}</p>}
              {customer.sentiment_notes && (
                <p className="text-sm text-gray-600 mt-2 italic">"{customer.sentiment_notes}"</p>
              )}
              {customer.source_url && (
                <a href={customer.source_url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline mt-2 inline-flex items-center">
                  View Source <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function NewsTab({ competitorId, articles }: { competitorId: number; articles: NewsArticle[] }) {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: Partial<NewsArticle> & { competitor_id: number }) => newsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
      setShowForm(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => newsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      competitor_id: competitorId,
      title: formData.get('title') as string,
      source: formData.get('source') as string || undefined,
      url: formData.get('url') as string || undefined,
      published_date: formData.get('published_date') ? new Date(formData.get('published_date') as string).toISOString() : undefined,
      summary: formData.get('summary') as string || undefined,
      category: formData.get('category') as string || undefined,
      sentiment: formData.get('sentiment') as string || undefined,
    };
    createMutation.mutate(data);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent News</h3>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Article
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Add News Article</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input type="text" name="title" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                  <input type="text" name="source" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
                  <input type="url" name="url" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Published Date</label>
                  <input type="date" name="published_date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input type="text" name="category" placeholder="e.g., funding, product, leadership" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sentiment</label>
                  <select name="sentiment" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Not specified</option>
                    <option value="positive">Positive</option>
                    <option value="neutral">Neutral</option>
                    <option value="negative">Negative</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
                  <textarea name="summary" rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition">Cancel</button>
                <button type="submit" disabled={createMutation.isPending} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
                  {createMutation.isPending ? 'Adding...' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {articles.length === 0 ? (
        <p className="text-sm text-gray-500 italic">No news articles added yet.</p>
      ) : (
        <div className="space-y-4">
          {articles.map((article) => (
            <div key={article.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h5 className="font-medium text-gray-900">{article.title}</h5>
                  <div className="flex items-center space-x-3 mt-2 text-sm text-gray-500">
                    {article.source && <span>{article.source}</span>}
                    {article.published_date && (
                      <span>{new Date(article.published_date).toLocaleDateString()}</span>
                    )}
                    {article.category && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">{article.category}</span>
                    )}
                    {article.sentiment && (
                      <span className={`px-2 py-1 text-xs rounded ${
                        article.sentiment === 'positive' ? 'bg-green-100 text-green-800' :
                        article.sentiment === 'negative' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>{article.sentiment}</span>
                    )}
                  </div>
                  {article.summary && <p className="text-sm text-gray-700 mt-2">{article.summary}</p>}
                  {article.url && (
                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline mt-2 inline-flex items-center">
                      Read Article <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  )}
                </div>
                <button onClick={() => deleteMutation.mutate(article.id)} className="text-red-600 hover:text-red-800 p-2">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SWOTTab({ competitorId, swot }: { competitorId: number; swot?: any }) {
  const [isEditing, setIsEditing] = useState(!swot);
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: any) => swotApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
      setIsEditing(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => swotApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
      setIsEditing(false);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      strengths: formData.get('strengths') as string || undefined,
      weaknesses: formData.get('weaknesses') as string || undefined,
      opportunities: formData.get('opportunities') as string || undefined,
      threats: formData.get('threats') as string || undefined,
    };

    if (swot) {
      updateMutation.mutate({ id: swot.id, data });
    } else {
      createMutation.mutate({ ...data, competitor_id: competitorId });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">SWOT Analysis</h3>
        {swot && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit SWOT
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Strengths</label>
              <textarea
                name="strengths"
                defaultValue={swot?.strengths || ''}
                rows={8}
                placeholder="List key strengths..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Weaknesses</label>
              <textarea
                name="weaknesses"
                defaultValue={swot?.weaknesses || ''}
                rows={8}
                placeholder="List key weaknesses..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Opportunities</label>
              <textarea
                name="opportunities"
                defaultValue={swot?.opportunities || ''}
                rows={8}
                placeholder="List key opportunities..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Threats</label>
              <textarea
                name="threats"
                defaultValue={swot?.threats || ''}
                rows={8}
                placeholder="List key threats..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            {swot && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={createMutation.isPending || updateMutation.isPending}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {createMutation.isPending || updateMutation.isPending ? 'Saving...' : 'Save SWOT'}
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-3">Strengths</h4>
            <p className="text-gray-700 whitespace-pre-wrap">{swot?.strengths || 'Not specified'}</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 mb-3">Weaknesses</h4>
            <p className="text-gray-700 whitespace-pre-wrap">{swot?.weaknesses || 'Not specified'}</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-3">Opportunities</h4>
            <p className="text-gray-700 whitespace-pre-wrap">{swot?.opportunities || 'Not specified'}</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h4 className="font-semibold text-yellow-900 mb-3">Threats</h4>
            <p className="text-gray-700 whitespace-pre-wrap">{swot?.threats || 'Not specified'}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function TechStackTab({ competitorId, techStack }: { competitorId: number; techStack: TechStack[] }) {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: Partial<TechStack> & { competitor_id: number }) => techStackApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
      setShowForm(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => techStackApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      competitor_id: competitorId,
      technology_name: formData.get('technology_name') as string,
      category: formData.get('category') as string || undefined,
      description: formData.get('description') as string || undefined,
      source: formData.get('source') as string || undefined,
      confidence_level: formData.get('confidence_level') as string || undefined,
    };
    createMutation.mutate(data);
  };

  const categoryGroups = techStack.reduce((acc, tech) => {
    const cat = tech.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(tech);
    return acc;
  }, {} as Record<string, TechStack[]>);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Technology Stack</h3>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Technology
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Technology</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Technology Name *</label>
                  <input type="text" name="technology_name" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input type="text" name="category" placeholder="e.g., frontend, backend, database" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confidence Level</label>
                  <select name="confidence_level" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Not specified</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="likely">Likely</option>
                    <option value="rumored">Rumored</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                  <input type="text" name="source" placeholder="Where did you learn about this?" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea name="description" rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition">Cancel</button>
                <button type="submit" disabled={createMutation.isPending} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
                  {createMutation.isPending ? 'Adding...' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {techStack.length === 0 ? (
        <p className="text-sm text-gray-500 italic">No technologies added yet.</p>
      ) : (
        <div className="space-y-6">
          {Object.entries(categoryGroups).map(([category, techs]) => (
            <div key={category}>
              <h4 className="text-md font-semibold text-gray-800 mb-3">{category}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {techs.map((tech) => (
                  <div key={tech.id} className="bg-gray-50 rounded-lg p-4 relative">
                    <button
                      onClick={() => deleteMutation.mutate(tech.id)}
                      className="absolute top-2 right-2 text-red-600 hover:text-red-800 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <h5 className="font-medium text-gray-900 pr-8">{tech.technology_name}</h5>
                    {tech.confidence_level && (
                      <span className={`inline-block mt-2 text-xs px-2 py-1 rounded ${
                        tech.confidence_level === 'confirmed' ? 'bg-green-100 text-green-800' :
                        tech.confidence_level === 'likely' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {tech.confidence_level}
                      </span>
                    )}
                    {tech.description && <p className="text-sm text-gray-600 mt-2">{tech.description}</p>}
                    {tech.source && <p className="text-xs text-gray-500 mt-2">Source: {tech.source}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BattleCardsTab({ competitorId, battleCards }: { competitorId: number; battleCards: BattleCard[] }) {
  const [showForm, setShowForm] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('differentiation');
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: Partial<BattleCard> & { competitor_id: number }) => battleCardApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
      setShowForm(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => battleCardApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitor', competitorId] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      competitor_id: competitorId,
      category: formData.get('category') as string,
      title: formData.get('title') as string,
      content: formData.get('content') as string,
      talking_points: formData.get('talking_points') as string || undefined,
      order_index: formData.get('order_index') ? parseInt(formData.get('order_index') as string) : 0,
    };
    createMutation.mutate(data);
  };

  const differentiationCards = battleCards.filter(c => c.category === 'differentiation');
  const rejectionCards = battleCards.filter(c => c.category === 'rejection_handling');

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Battle Cards</h3>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Card
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Add Battle Card</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                  <select name="category" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="differentiation">Differentiation</option>
                    <option value="rejection_handling">Rejection Handling</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input type="text" name="title" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
                  <textarea name="content" required rows={6} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Talking Points</label>
                  <textarea name="talking_points" rows={4} placeholder="Bullet points for quick reference..." className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Order Index</label>
                  <input type="number" name="order_index" defaultValue={0} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition">Cancel</button>
                <button type="submit" disabled={createMutation.isPending} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
                  {createMutation.isPending ? 'Adding...' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="mb-6">
        <div className="flex space-x-4 border-b border-gray-200">
          <button
            onClick={() => setActiveCategory('differentiation')}
            className={`px-4 py-2 border-b-2 font-medium text-sm transition ${
              activeCategory === 'differentiation'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Differentiation ({differentiationCards.length})
          </button>
          <button
            onClick={() => setActiveCategory('rejection_handling')}
            className={`px-4 py-2 border-b-2 font-medium text-sm transition ${
              activeCategory === 'rejection_handling'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Rejection Handling ({rejectionCards.length})
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {activeCategory === 'differentiation' && (
          <>
            {differentiationCards.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No differentiation cards added yet.</p>
            ) : (
              differentiationCards.map((card) => (
                <div key={card.id} className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">{card.title}</h4>
                    <button onClick={() => deleteMutation.mutate(card.id)} className="text-red-600 hover:text-red-800 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap mb-3">{card.content}</p>
                  {card.talking_points && (
                    <div className="bg-white bg-opacity-50 rounded p-3 mt-3">
                      <p className="text-sm font-medium text-gray-900 mb-2">Key Talking Points:</p>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap">{card.talking_points}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </>
        )}

        {activeCategory === 'rejection_handling' && (
          <>
            {rejectionCards.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No rejection handling cards added yet.</p>
            ) : (
              rejectionCards.map((card) => (
                <div key={card.id} className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">{card.title}</h4>
                    <button onClick={() => deleteMutation.mutate(card.id)} className="text-red-600 hover:text-red-800 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap mb-3">{card.content}</p>
                  {card.talking_points && (
                    <div className="bg-white bg-opacity-50 rounded p-3 mt-3">
                      <p className="text-sm font-medium text-gray-900 mb-2">Key Talking Points:</p>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap">{card.talking_points}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}
