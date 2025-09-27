import React, { useEffect, useState } from "react";
import { History, Clock, MessageSquare, Building2, CheckCircle, AlertCircle, XCircle, Calendar, Filter, Search, Loader2 } from "lucide-react";

const UserHistory = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await fetch("http://localhost:3000/user/gethistory", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch feedbacks");
        const data = await res.json();
        setFeedbacks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  const getStatusConfig = (status) => {
    const statusLower = (status || "pending").toLowerCase();
    switch (statusLower) {
      case "resolved":
      case "completed":
        return {
          color: "text-emerald-700",
          bgColor: "bg-emerald-100",
          borderColor: "border-emerald-200",
          icon: CheckCircle,
          label: "Resolved"
        };
      case "in progress":
      case "processing":
        return {
          color: "text-blue-700",
          bgColor: "bg-blue-100",
          borderColor: "border-blue-200",
          icon: Clock,
          label: "In Progress"
        };
      case "rejected":
      case "closed":
        return {
          color: "text-red-700",
          bgColor: "bg-red-100",
          borderColor: "border-red-200",
          icon: XCircle,
          label: "Rejected"
        };
      default:
        return {
          color: "text-orange-700",
          bgColor: "bg-orange-100",
          borderColor: "border-orange-200",
          icon: AlertCircle,
          label: "Pending"
        };
    }
  };

  const getDepartmentConfig = (department) => {
    switch (department) {
      case "Transport":
        return { icon: "🚌", color: "bg-blue-500" };
      case "Water":
        return { icon: "💧", color: "bg-cyan-500" };
      case "Electricity":
        return { icon: "⚡", color: "bg-yellow-500" };
      case "Waste Management":
        return { icon: "🗑️", color: "bg-green-500" };
      default:
        return { icon: "🏢", color: "bg-gray-500" };
    }
  };

  const filteredFeedbacks = feedbacks.filter(fb => {
    const matchesSearch = fb.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (fb.department || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || 
                         (fb.status || "pending").toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mb-6 mx-auto animate-pulse">
              <Loader2 className="w-10 h-10 text-white animate-spin" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Loading Your History</h3>
          <p className="text-gray-600">Please wait while we fetch your feedback submissions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center mb-6 mx-auto">
            <XCircle className="w-10 h-10 text-red-600" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Unable to Load History</h3>
          <p className="text-gray-600 mb-6">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-6xl mx-auto p-6 md:p-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <History className="w-4 h-4 mr-2" />
            Feedback History
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Submissions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track the status and progress of all your feedback submissions
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by message or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-12 pr-8 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white min-w-[160px]"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredFeedbacks.length} of {feedbacks.length} submissions
          </div>
        </div>

        {/* Feedbacks List */}
        {filteredFeedbacks.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-12 text-center">
            <History className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              {feedbacks.length === 0 ? "No Submissions Yet" : "No Results Found"}
            </h3>
            <p className="text-gray-600 mb-8">
              {feedbacks.length === 0 
                ? "You haven't submitted any feedback yet. Start by submitting your first feedback!"
                : "Try adjusting your search terms or filters to find what you're looking for."
              }
            </p>
            {feedbacks.length === 0 && (
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300">
                Submit Feedback
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredFeedbacks.map((fb, index) => {
              const statusConfig = getStatusConfig(fb.status);
              const deptConfig = getDepartmentConfig(fb.department);
              const StatusIcon = statusConfig.icon;

              return (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]">
                  <div className="p-6 md:p-8">
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                      <div className="flex items-center space-x-4 mb-4 md:mb-0">
                        <div className={`w-12 h-12 ${deptConfig.color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}>
                          {deptConfig.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{fb.department || "General"}</h3>
                          <div className="flex items-center space-x-2 text-gray-500">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{new Date(fb.date).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full border ${statusConfig.bgColor} ${statusConfig.borderColor}`}>
                        <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                        <span className={`font-semibold text-sm ${statusConfig.color}`}>
                          {statusConfig.label}
                        </span>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="mb-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <MessageSquare className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-gray-900">Feedback Message</span>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 border-l-4 border-blue-500">
                        <p className="text-gray-800 leading-relaxed">{fb.message}</p>
                      </div>
                    </div>

                    {/* Additional Info */}
               
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Statistics Summary */}
        {feedbacks.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl shadow-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6 text-center">Your Feedback Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{feedbacks.length}</div>
                <div className="text-blue-100">Total Submissions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {feedbacks.filter(fb => (fb.status || "").toLowerCase() === "resolved").length}
                </div>
                <div className="text-blue-100">Resolved</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {feedbacks.filter(fb => (fb.status || "pending").toLowerCase() === "pending").length}
                </div>
                <div className="text-blue-100">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {feedbacks.filter(fb => (fb.status || "").toLowerCase().includes("rejected")).length}
                </div>
                <div className="text-blue-100">Rejected</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserHistory;