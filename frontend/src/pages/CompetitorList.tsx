import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Plus, Building, Users, DollarSign, TrendingUp } from 'lucide-react';
import { competitorApi, Competitor } from '../api/client';

export default function CompetitorList() {
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: competitors, isLoading } = useQuery({
    queryKey: ['competitors'],
    queryFn: async () => {
      const response = await competitorApi.list();
      return response.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: Partial<Competitor>) => competitorApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['competitors'] });
      setShowForm(false);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      website: formData.get('website') as string || undefined,
      headquarters: formData.get('headquarters') as string || undefined,
      employees: formData.get('employees') ? parseInt(formData.get('employees') as string) : undefined,
      years_in_operation: formData.get('years_in_operation') ? parseInt(formData.get('years_in_operation') as string) : undefined,
      description: formData.get('description') as string || undefined,
    };
    createMutation.mutate(data);
  };

  const formatCurrency = (value?: number) => {
    if (!value) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading competitors...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Competitors</h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Competitor
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New Competitor</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Website
                  </label>
                  <input
                    type="url"
                    name="website"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Headquarters
                  </label>
                  <input
                    type="text"
                    name="headquarters"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Employees
                    </label>
                    <input
                      type="number"
                      name="employees"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Years Active
                    </label>
                    <input
                      type="number"
                      name="years_in_operation"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {createMutation.isPending ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {competitors?.map((competitor) => (
          <div
            key={competitor.id}
            onClick={() => navigate(`/competitor/${competitor.id}`)}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{competitor.name}</h3>
                {competitor.headquarters && (
                  <p className="text-sm text-gray-500 mt-1">{competitor.headquarters}</p>
                )}
              </div>
              <Building className="w-6 h-6 text-blue-600" />
            </div>

            {competitor.description && (
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{competitor.description}</p>
            )}

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Employees</p>
                  <p className="text-sm font-medium text-gray-900">
                    {competitor.employees?.toLocaleString() || 'N/A'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Years Active</p>
                  <p className="text-sm font-medium text-gray-900">
                    {competitor.years_in_operation || 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {(competitor.revenue_year1 || competitor.revenue_year2 || competitor.revenue_year3) && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-2 mb-2">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <p className="text-xs text-gray-500">Revenue (Last 3 Years)</p>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-900">{formatCurrency(competitor.revenue_year1)}</span>
                  <span className="text-gray-900">{formatCurrency(competitor.revenue_year2)}</span>
                  <span className="text-gray-900">{formatCurrency(competitor.revenue_year3)}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {competitors && competitors.length === 0 && (
        <div className="text-center py-12">
          <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No competitors yet</h3>
          <p className="text-gray-500">Get started by adding your first competitor.</p>
        </div>
      )}
    </div>
  );
}
