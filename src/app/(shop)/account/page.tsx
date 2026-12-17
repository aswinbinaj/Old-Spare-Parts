'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Car,
  Package,
  MapPin,
  User,
  CheckCircle2,
  ExternalLink,
  Plus,
} from 'lucide-react';
import { useVehicleStore } from '@/store/vehicle.store';
import { useUIStore } from '@/store/ui.store';

export default function AccountPage() {
  const { currentVehicle, savedVehicles } = useVehicleStore();
  const { openVehicleModal } = useUIStore();
  const [activeTab, setActiveTab] = useState<'orders' | 'garage' | 'addresses'>('orders');

  const mockOrders = [
    {
      id: 'OSP-849201',
      date: 'September 24, 2026',
      status: 'Delivered',
      total: '₹1,49,990',
      items: [
        {
          name: 'Elite Series Carbon-Ceramic Front Brake Kit - Stage 3',
          qty: 1,
          price: '₹1,49,990',
        },
      ],
      trackingNumber: '1Z9999999999999999',
    },
    {
      id: 'OSP-772910',
      date: 'August 12, 2026',
      status: 'Delivered',
      total: '₹9,578',
      items: [
        {
          name: 'High-Flow Performance Air Filter 33-2129',
          qty: 2,
          price: '₹3,590',
        },
        {
          name: 'Racing Brake Fluid DOT 4 - 500ml',
          qty: 2,
          price: '₹1,199',
        },
      ],
      trackingNumber: '1Z8888888888888888',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/40 py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-8 border-b border-slate-200 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Customer Account
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 font-medium">
              Manage your verified vehicles, tracked orders, and shipping preferences.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-sm font-bold text-slate-800 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-2xs">
              Alex Sunny (Enthusiast Member)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* SIDEBAR TABS */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-1.5">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'orders'
                  ? 'bg-red-50 text-red-600'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Order History</span>
            </button>

            <button
              onClick={() => setActiveTab('garage')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'garage'
                  ? 'bg-red-50 text-red-600'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Car className="w-4 h-4" />
              <span>My Garage & Vehicles</span>
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'addresses'
                  ? 'bg-red-50 text-red-600'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Saved Addresses</span>
            </button>
          </div>

          {/* MAIN TAB CONTENT */}
          <div className="lg:col-span-9 space-y-6">
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Recent Orders
                </h2>

                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-100 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 font-mono">
                            {order.id}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500 font-medium">{order.date}</span>
                        </div>
                        <div className="flex items-center gap-3.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {order.status}
                          </span>
                          <span className="font-black text-slate-900 text-base">
                            {order.total}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex justify-between items-center text-sm text-slate-800"
                          >
                            <span>
                              <strong>{item.qty}x</strong> {item.name}
                            </span>
                            <span className="font-bold text-slate-900">
                              {item.price}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-500">
                        <span>Tracking ID: <strong className="text-slate-700 font-mono">{order.trackingNumber}</strong></span>
                        <a
                          href="#"
                          className="flex items-center gap-1.5 text-red-600 font-bold hover:underline"
                        >
                          <span>Track Package</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MY GARAGE TAB */}
            {activeTab === 'garage' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    My Saved Vehicles
                  </h2>
                  <button
                    onClick={openVehicleModal}
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-red-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Vehicle</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {savedVehicles.map((v, idx) => {
                    const isCurrent =
                      currentVehicle?.year === v.year &&
                      currentVehicle?.make === v.make &&
                      currentVehicle?.model === v.model;

                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl border p-6 bg-white shadow-2xs space-y-4 ${
                          isCurrent
                            ? 'border-red-600 ring-2 ring-red-600/20'
                            : 'border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                            Garage Slot #{idx + 1}
                          </span>
                          {isCurrent && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-md">
                              Active Compatibility Filter
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-lg font-black text-slate-900">
                            {v.year} {v.make} {v.model}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600 font-medium">
                            Engine / Trim: {v.engine}
                          </p>
                        </div>

                        <div className="pt-2 flex gap-3">
                          <Link
                            href="/products"
                            className="flex-1 text-center h-10 flex items-center justify-center px-4 rounded-xl bg-slate-950 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
                          >
                            Find Parts
                          </Link>
                          <button
                            onClick={openVehicleModal}
                            className="h-10 px-4 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SAVED ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Default Shipping & Billing
                </h2>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs space-y-3 text-sm text-slate-700">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-base font-bold text-slate-900">Alex Sunny</span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Default Delivery Address
                    </span>
                  </div>
                  <p className="font-medium text-slate-800">742 Evergreen Terrace, Suite 4B</p>
                  <p className="text-slate-600">Springfield, OR 97477, United States</p>
                  <p className="text-slate-600">Contact: +1 (555) 234-5678</p>
                  <div className="pt-3">
                    <button className="text-sm font-bold text-red-600 hover:text-red-700 transition-colors">
                      Edit Address Details
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
