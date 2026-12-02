const farmers = [
  { id: 'F-2401', name: 'Arjun Patel', location: 'Nashik, Maharashtra', crop: 'Grapes', acreage: 4.5, status: 'Verified', amount: 12500, initials: 'AP' },
  { id: 'F-2402', name: 'Meera Devi', location: 'Jaipur, Rajasthan', crop: 'Mustard', acreage: 6.2, status: 'Pending', amount: 8500, initials: 'MD' },
  { id: 'F-2403', name: 'Ravi Kumar', location: 'Warangal, Telangana', crop: 'Cotton', acreage: 3.8, status: 'Verified', amount: 15000, initials: 'RK' },
  { id: 'F-2404', name: 'Sunita Reddy', location: 'Guntur, Andhra Pradesh', crop: 'Rice', acreage: 5.1, status: 'Review', amount: 10000, initials: 'SR' },
  { id: 'F-2405', name: 'Harpreet Singh', location: 'Ludhiana, Punjab', crop: 'Wheat', acreage: 8.4, status: 'Verified', amount: 18000, initials: 'HS' },
  { id: 'F-2406', name: 'Kavita Naik', location: 'Belgaum, Karnataka', crop: 'Sugarcane', acreage: 7.0, status: 'Pending', amount: 11000, initials: 'KN' },
]

export function getFarmers() {
  return Promise.resolve(farmers)
}

export function getFarmer(id) {
  return Promise.resolve(farmers.find((farmer) => farmer.id === id) || null)
}

export function getTransactions() {
  return Promise.resolve([
    { id: 'TX-98241', farmer: 'Arjun Patel', scheme: 'PM-KISAN Support', date: 'Nov 18, 2024', amount: 2000, status: 'Completed' },
    { id: 'TX-98240', farmer: 'Ravi Kumar', scheme: 'Crop Insurance Relief', date: 'Nov 17, 2024', amount: 5000, status: 'Completed' },
    { id: 'TX-98239', farmer: 'Meera Devi', scheme: 'PM-KISAN Support', date: 'Nov 16, 2024', amount: 2000, status: 'Processing' },
    { id: 'TX-98238', farmer: 'Harpreet Singh', scheme: 'Drought Recovery Fund', date: 'Nov 15, 2024', amount: 8000, status: 'Completed' },
  ])
}
