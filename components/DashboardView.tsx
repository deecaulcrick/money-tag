import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, CheckCircle, AlertCircle, Calendar, ArrowLeft } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Rectangle, AreaChart, Area } from 'recharts';
import { Doughnut } from 'react-chartjs-2';
import { AnalysisResult } from '@/types/index';
import { formatCurrency } from '@/utils/format';


const COLORS = ['#dedf55', '#fdb52a', '#ff6c1f', '#d4b8de', '#febaed', '#b89825', '#76b3d0', '#ff7d59'];

interface DashboardViewProps {
  analysis: AnalysisResult;
  // analysis: AnalysisResult;
  onReset?: () => void;
}

export default function DashboardView({ analysis, onReset }: DashboardViewProps) {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-4xl text-slate-800">Financial Analysis</h1>
          </div>
          <p className="text-slate-600">Your comprehensive financial overview</p>
        </div>
        {onReset && (
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 rounded-xl hover:bg-slate-50 border border-slate-200 transition-colors font-body"
          >
            <ArrowLeft className="w-5 h-5" />
            New Analysis
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white text-black rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">Total Income</span>
              <TrendingUp className="w-5 h-5" />
            </div>
            <h4 className="text-4xl font-heading">{formatCurrency(analysis.summary.totalIncome)}</h4>
            <p className="text-sm text-gray-700 mt-1">{analysis.summary.transactionCount} transactions</p>
          </div>

          <div className="bg-white rounded-xl p-6 text-black shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">Total Expenses</span>
              <TrendingDown className="w-5 h-5" />
            </div>
            <h4 className="text-4xl font-heading">{formatCurrency(analysis.summary.totalExpenses)}</h4>
            <p className="text-sm text-gray-700 mt-1">
              Largest: {formatCurrency(analysis.summary.largestExpense.amount)}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 text-black shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">Net Savings</span>
              <DollarSign className="w-5 h-5" />
            </div>
            <h4 className="text-4xl font-heading">{formatCurrency(analysis.summary.netSavings)}</h4>
            <p className="text-sm text-gray-700 mt-1">
              {analysis.summary.netSavings > 0 ? 'Great job!' : 'Need improvement'}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 text-black shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">Savings Rate</span>
              <CheckCircle className="w-5 h-5" />
            </div>
            <h4 className="text-3xl font-heading">{analysis.summary.savingsRate}%</h4>
            <p className="text-sm text-gray-700 mt-1">
              {analysis.summary.savingsRate >= 20 ? 'Excellent!' : 'Target: 20%'}
            </p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Breakdown */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-3xl tracking-tighter text-slate-800 mb-4">Weekly Trends</h2>
            <AreaChart
              style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
              responsive
              data={analysis.weeklyTrends}
              margin={{
                top: 20,
                right: 0,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis width="auto" />
              <Tooltip />
              <Area type="monotone" dataKey="income" stackId="1" stroke="#7fa85a" fill="#7fa85a" />
              <Area type="monotone" dataKey="expenses" stackId="1" stroke="#e1d2ff" fill="#e1d2ff" />

            </AreaChart>

          </div>



          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-3xl tracking-tighter text-slate-800 mb-4">Cashflow Analysis</h2>

            <BarChart
              style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618, borderRadius: '16px' }}
              responsive
              data={analysis.weeklyTrends}
              margin={{
                top: 5,
                right: 0,
                left: 0,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis width="auto" />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#d1aeff" activeBar={<Rectangle radius={16} />} shape={<Rectangle radius={16} />} />
              <Bar dataKey="expenses" fill="#B3EB6E" activeBar={<Rectangle radius={16} />} shape={<Rectangle radius={16} />} />
            </BarChart>


          </div>
        </div>
        {/* Weekly Trends */}



        {/* Category Bar Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl tracking-tighter text-slate-800 mb-4">Top Expenses Spending Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analysis.topExpenses}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="description" angle={0} textAnchor="middle" height={100} />
              <YAxis />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Bar dataKey="amount" fill="#5e4075" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Doughnut Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl tracking-tighter text-slate-800 mb-4">Category Spending Breakdown</h2>
          <div className=' flex items-center justify-between'>

            <RePieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
              <Pie
                data={analysis.categories as any}
                innerRadius="60%"
                outerRadius="80%"
                // Corner radius is the rounded edge of each pie slice
                cornerRadius="50%"
                fill="#8884d8"
                // padding angle is the gap between each pie slice
                paddingAngle={5}
                dataKey="amount"
                isAnimationActive
              />
            </RePieChart>

            <div className='grid grid-cols-3 gap-4 pr-6'>
              {analysis.categories.map((entry, index) => (
                <div key={`legend-${index}`} className="flex items-center justify-between gap-2 mb-1 border p-4 rounded-xl">
                  <div className='flex items-center gap-2 mb-2'>
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: `${entry.fill}` }}
                    ></div>
                    <div className="text-slate-700">{entry.category}</div>
                  </div>
                  <div className="text-slate-500 text-sm">{formatCurrency(entry.amount)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>


        {/* Advice Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl tracking-tighter text-slate-800 mb-4 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-blue-600" />
            Financial Advice
          </h2>
          <div className="space-y-3">
            {analysis.advice.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${item.type === 'success'
                  ? 'bg-green-50 border-green-500'
                  : item.type === 'warning'
                    ? 'bg-yellow-50 border-yellow-500'
                    : 'bg-blue-50 border-blue-500'
                  }`}
              >
                <div className="flex items-start gap-3">
                  {item.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  ) : item.type === 'warning' ? (
                    <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <p className="font-semibold text-slate-800">{item.category}</p>
                    <p className="text-slate-600 text-sm mt-1">{item.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Key Insights */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-3xl tracking-tighter text-slate-800 mb-4">Key Insights</h2>
            <ul className="space-y-3">
              {analysis.insights.map((insight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#d1aeff] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-slate-600">{insight}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Recurring Expenses */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-3xl tracking-tighter text-slate-800 mb-4 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-[#d1aeff]" />
              Recurring Expenses
            </h2>
            <div className="space-y-3">
              {analysis.recurringExpenses.map((expense, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div>
                    <p className="font-medium text-slate-800">{expense.description}</p>
                    <p className="text-sm text-slate-500">{expense.category}</p>
                  </div>
                  <p className="font-semibold text-slate-800">{formatCurrency(expense.amount)}</p>
                </div>
              ))}
              {analysis.recurringExpenses.length === 0 && (
                <p className="text-slate-500 text-center py-4">No recurring expenses detected</p>
              )}
            </div>
          </div>
        </div>

        {/* Top Expenses */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl tracking-tighter text-slate-800 mb-4">Top Expenses</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-600 font-semibold">Date</th>
                  <th className="text-left py-3 px-4 text-slate-600 font-semibold">Description</th>
                  <th className="text-left py-3 px-4 text-slate-600 font-semibold">Category</th>
                  <th className="text-right py-3 px-4 text-slate-600 font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {analysis.topExpenses.map((expense, index) => (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 text-slate-600 text-xl">{expense.date}</td>
                    <td className="py-3 px-4 text-slate-800 text-xl">{expense.description}</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-[#f6efff] text-blue-700 rounded-full  text-xl">
                        {expense.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-xl text-slate-800">
                      {formatCurrency(expense.amount)}
                    </td>
                  </tr>
                ))}
                {analysis.topExpenses.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-500">
                      No expenses to display
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div >
  );
}
