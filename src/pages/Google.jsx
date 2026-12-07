import React from 'react';

const GoogleForm = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <i className="fas fa-shield-alt text-white text-4xl"></i>
        </div>
        <h2 className="text-3xl font-bold text-gray-800">Freebuff</h2>
        <p className="text-gray-600">Service Catalog</p>
        <p className="text-gray-500 mt-2">Browse and discover services</p>
      </div>
    </div>
  );
};

export default GoogleForm;