import React, { useEffect, useState } from "react";
import { MessageSquare, History, MapPin, Upload, User, Mail, Building2, FileText, Camera, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FeedbackForm = () => {
  const Navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    message: "",
  });
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("submit");

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    console.log(loggedUser);
    if (loggedUser) {
      setUser(loggedUser);
    } 
  }, []);

  const [images, setImages] = useState([]);
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [gettingLocation, setGettingLocation] = useState(false);

  // Handle text input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file input
  const handleFileChange = (e) => {
    setImages([...e.target.files]);
  };

  // Get user location
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setGettingLocation(false);
      },
      (err) => {
        alert("Unable to fetch location. Please allow location access.");
        setGettingLocation(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("name", user.name);
    formDataToSend.append("email", user.email);
    formDataToSend.append("department", formData.department);
    formDataToSend.append("message", formData.message);
    formDataToSend.append("latitude", location.latitude || "");
    formDataToSend.append("longitude", location.longitude || "");

    images.forEach((file) => formDataToSend.append("images", file));

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:3000/user/createfeedback", {
        method: "POST",
        body: formDataToSend,
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to submit feedback");

      alert("✅ Feedback submitted successfully!");
      setFormData({ name: "", email: "", department: "", message: "" });
      setImages([]);
      setLocation({ latitude: null, longitude: null });
    } catch (err) {
      alert("❌ " + err.message);
    }
  };

  const departments = [
    { value: "Transport", icon: "🚌", color: "bg-blue-500" },
    { value: "Water", icon: "💧", color: "bg-cyan-500" },
    { value: "Electricity", icon: "⚡", color: "bg-yellow-500" },
    { value: "Waste Management", icon: "🗑️", color: "bg-green-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Main Content */}
      <div className="p-8 max-w-4xl mx-auto">
        {activeTab === "submit" ? (
          <div>
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                <MessageSquare className="w-4 h-4 mr-2" />
                Submit Feedback
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Share Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  Concerns
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              One place to report your issues
              </p>
            </div>

            {/* Form */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
              <div className="p-8 md:p-12 space-y-8">
                {/* Department Selection */}
                <div className="space-y-4">
                  <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <span>Select Department</span>
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {departments.map((dept) => (
                      <label
                        key={dept.value}
                        className={`relative flex items-center p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                          formData.department === dept.value
                            ? "border-blue-500 bg-blue-50 shadow-lg"
                            : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="department"
                          value={dept.value}
                          onChange={handleChange}
                          className="sr-only"
                          required
                        />
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-12 h-12 ${dept.color} rounded-xl flex items-center justify-center text-white text-xl`}
                          >
                            {dept.icon}
                          </div>
                          <span className="font-semibold text-gray-900">{dept.value}</span>
                        </div>
                        {formData.department === dept.value && (
                          <div className="absolute top-4 right-4 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-white rounded-full"></div>
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-4">
                  <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span>Your Feedback</span>
                  </label>
                  <textarea
                    name="message"
                    placeholder="Please describe your feedback, concern, or suggestion in detail..."
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 resize-none"
                    required
                  ></textarea>
                </div>

                {/* Image Upload */}
                <div className="space-y-4">
                  <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                    <Camera className="w-5 h-5 text-blue-600" />
                    <span>Attach Images</span>
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-blue-300 rounded-2xl bg-blue-50/50 hover:bg-blue-50 transition-colors">
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-blue-600 font-medium">Click to upload images</p>
                        <p className="text-sm text-gray-500">PNG, JPG up to 10MB each</p>
                      </div>
                    </div>
                  </div>

                  {/* Image Previews */}
                  {images.length > 0 && (
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-4">
                      {images.map((file, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`preview-${index}`}
                            className="rounded-xl object-cover h-24 w-full shadow-lg"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors"></div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Location */}
                <div className="space-y-4">
                  <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span>Location </span>
                  </label>
                  <button
                    type="button"
                    onClick={getLocation}
                    disabled={gettingLocation}
                    className="flex items-center justify-center space-x-3 w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>{gettingLocation ? "Getting Location..." : "📍 Get My Location"}</span>
                  </button>

                  {location.latitude && location.longitude && (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
                      <div className="flex items-center space-x-2 text-emerald-800">
                        <MapPin className="w-5 h-5" />
                        <span className="font-medium">Location captured:</span>
                      </div>
                      <p className="text-emerald-700 font-mono text-sm mt-1">
                        {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                      </p>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  className="group relative w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-blue-500/25"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                  <div className="relative flex items-center justify-center space-x-3">
                    <Send className="w-6 h-6" />
                    <span className="text-lg">Submit Feedback</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        ) : (
          Navigate("/history")
        )}
      </div>
    </div>
  );
};

export default FeedbackForm;
