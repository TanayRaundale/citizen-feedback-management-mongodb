import React, { useEffect, useState } from "react";
import {
  Shield,
  MessageSquare,
  Calendar,
  MapPin,
  Eye,
  Trash2,
  CheckCircle,
  AlertCircle,
  XCircle,
  Clock,
  Users,
  Building2,
  Camera,
  ExternalLink,
  Loader2,
  Search,
  Filter,
  RefreshCw,
  BarChart3
} from "lucide-react";

const AdminHome = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDepartment, setFilterDepartment] = useState("all");

  const token = localStorage.getItem("admintoken");

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/admin/getfeedbackbydept", {
        headers: { Authorization: `Bearer ${token}` },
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

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const deleteFeedback = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) return;

    try {
      const res = await fetch(`http://localhost:3000/admin/deletefeedback/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete feedback");
      setFeedbacks(feedbacks.filter((fb) => fb._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:3000/admin/updatefeedback/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");

      setFeedbacks(feedbacks.map((fb) => (fb._id === id ? { ...fb, status: newStatus } : fb)));
    } catch (err) {
      alert(err.message);
    }
  };

  const getStatusConfig = (status) => {
    const statusLower = (status || "pending").toLowerCase();
    switch (statusLower) {
      case "resolved":
        return {
          color: "text-emerald-700",
          bgColor: "bg-emerald-100",
          borderColor: "border-emerald-200",
          icon: CheckCircle,
          label: "Resolved"
        };
      case "in progress":
        return {
          color: "text-blue-700",
          bgColor: "bg-blue-100",
          borderColor: "border-blue-200",
          icon: Clock,
          label: "In Progress"
        };
      case "rejected":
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
      (fb.department || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (fb.name || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" ||
      (fb.status || "pending").toLowerCase() === filterStatus.toLowerCase();
    const matchesDepartment = filterDepartment === "all" ||
      (fb.department || "").toLowerCase() === filterDepartment.toLowerCase();
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const getStats = () => {
    const total = feedbacks.length;
    const resolved = feedbacks.filter(fb => (fb.status || "").toLowerCase() === "resolved").length;
    const pending = feedbacks.filter(fb => (fb.status || "pending").toLowerCase() === "pending").length;
    const inProgress = feedbacks.filter(fb => (fb.status || "").toLowerCase().includes("progress")).length;
    return { total, resolved, pending, inProgress };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mb-6 mx-auto animate-pulse">
              <Loader2 className="w-10 h-10 text-white animate-spin" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Loading Dashboard</h3>
          <p className="text-gray-600">Please wait while we fetch the feedback data...</p>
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
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Unable to Load Data</h3>
          <p className="text-gray-600 mb-6">Error: {error}</p>
          <button
            onClick={fetchFeedbacks}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto p-6 md:p-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Shield className="w-4 h-4 mr-2" />
            Admin Dashboard
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Department <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Feedback</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Monitor, manage, and respond to citizen feedback efficiently
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Feedback</p>
                <p className="text-3xl font-bold">{stats.total}</p>
              </div>
              <BarChart3 className="w-10 h-10 text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm font-medium">Resolved</p>
                <p className="text-3xl font-bold">{stats.resolved}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-emerald-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium">Pending</p>
                <p className="text-3xl font-bold">{stats.pending}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-orange-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">In Progress</p>
                <p className="text-3xl font-bold">{stats.inProgress}</p>
              </div>
              <Clock className="w-10 h-10 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by message, department, or citizen name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              />
            </div>

            {/* Status Filter */}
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

            {/* Department Filter */}
            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="pl-12 pr-8 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white min-w-[180px]"
              >
                <option value="all">All Departments</option>
                <option value="transport">Transport</option>
                <option value="water">Water</option>
                <option value="electricity">Electricity</option>
                <option value="waste management">Waste Management</option>
              </select>
            </div>

            {/* Refresh Button */}
            <button
              onClick={fetchFeedbacks}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredFeedbacks.length} of {feedbacks.length} feedback submissions
          </div>
        </div>

        {/* Feedback Cards */}
        {filteredFeedbacks.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-12 text-center">
            <MessageSquare className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">No Feedback Found</h3>
            <p className="text-gray-600">
              {feedbacks.length === 0
                ? "No feedback submissions available for your department."
                : "Try adjusting your search terms or filters to find what you're looking for."
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {filteredFeedbacks.map((fb) => {
              const statusConfig = getStatusConfig(fb.status);
              const deptConfig = getDepartmentConfig(fb.department);
              const StatusIcon = statusConfig.icon;

              return (
                <div key={fb._id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 ${deptConfig.color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}>
                          {deptConfig.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{fb.department || "General"}</h3>
                          <div className="flex items-center space-x-2 text-gray-500 text-sm">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(fb.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full border ${statusConfig.bgColor} ${statusConfig.borderColor}`}>
                        <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                        <span className={`font-medium text-xs ${statusConfig.color}`}>
                          {statusConfig.label}
                        </span>
                      </div>
                    </div>

                    {/* Citizen Info */}
                    {fb.name && (
                      <div className="flex items-center space-x-2 mb-4">
                        <Users className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-gray-700">
                          <strong>Citizen:</strong> {fb.name} ({fb.email})
                        </span>
                      </div>
                    )}

                    {/* Message */}
                    <div className="mb-6">
                      <p className="text-gray-800 leading-relaxed line-clamp-3">{fb.message}</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedFeedback(fb)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>

                      {fb.status !== "Resolved" && (
                        <button
                          onClick={() => updateStatus(fb._id, "Resolved")}
                          className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Mark Resolved</span>
                        </button>
                      )}

                      <button
                        onClick={() => deleteFeedback(fb._id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Selected Feedback Details Modal */}
        {selectedFeedback && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Feedback Details</h3>
                  <button
                    onClick={() => setSelectedFeedback(null)}
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <XCircle className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Department</h4>
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${getDepartmentConfig(selectedFeedback.department).color} rounded-lg flex items-center justify-center text-white`}>
                          {getDepartmentConfig(selectedFeedback.department).icon}
                        </div>
                        <span className="text-gray-800">{selectedFeedback.department || "N/A"}</span>
                      </div>
                    </div>


                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Status</h4>
                      <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full border ${getStatusConfig(selectedFeedback.status).bgColor} ${getStatusConfig(selectedFeedback.status).borderColor}`}>
                        {/* Render the icon as a JSX element */}
                        {React.createElement(getStatusConfig(selectedFeedback.status).icon, { className: `w-4 h-4 ${getStatusConfig(selectedFeedback.status).color}` })}

                        <span className={`font-medium ${getStatusConfig(selectedFeedback.status).color}`}>
                          {getStatusConfig(selectedFeedback.status).label}
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Message */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Message</h4>
                    <div className="bg-gray-50 rounded-xl p-4 border-l-4 border-blue-500">
                      <p className="text-gray-800 leading-relaxed">{selectedFeedback.message}</p>
                    </div>
                  </div>

                  {/* Images */}
                  {selectedFeedback.images && selectedFeedback.images.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                        <Camera className="w-5 h-5 text-blue-600" />
                        <span>Attached Images</span>
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {selectedFeedback.images.map((img, i) => (
                          <div key={i} className="relative group">
                            <img
                              src={`http://localhost:3000/${img}`}
                              alt={`Feedback ${i + 1}`}
                              className="w-full h-32 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Location */}
                  {selectedFeedback.location ? (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        <span>Location</span>
                      </h4>
                      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                        <p className="text-gray-800 mb-3">
                          <strong>Coordinates:</strong> {selectedFeedback.location.latitude}, {selectedFeedback.location.longitude}
                        </p>
                        <a
                          href={`https://www.google.com/maps?q=${selectedFeedback.location.latitude},${selectedFeedback.location.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>View on Google Maps</span>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                      <p className="text-gray-600 italic">No location provided</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminHome;