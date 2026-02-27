"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Home,
  Briefcase,
  X,
  Check,
  Calendar,
  User,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";

interface Address {
  id: number;
  label: string;
  type: "home" | "work" | "other";
  flat: string;
  area: string;
  landmark?: string;
  city: string;
  state: string;
  pin: string;
  phone: string;
  isDefault: boolean;
}

const defaultAddresses: Address[] = [
  {
    id: 1,
    label: "Home",
    type: "home",
    flat: "Flat 4B, Sunrise Apartments",
    area: "MG Road, Banjara Hills",
    landmark: "Near Inorbit Mall",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500034",
    phone: "9876543210",
    isDefault: true,
  },
  {
    id: 2,
    label: "Office",
    type: "work",
    flat: "Floor 3, Tech Park",
    area: "HITEC City",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500081",
    phone: "9876543210",
    isDefault: false,
  },
];

const TYPE_ICONS = {
  home: Home,
  work: Briefcase,
  other: MapPin,
};

const TYPE_COLORS = {
  home: "bg-blue-50 text-blue-600 border-blue-100",
  work: "bg-purple-50 text-purple-600 border-purple-100",
  other: "bg-gray-50 text-gray-600 border-gray-100",
};

function AddressModal({
  onClose,
  onSave,
  initial,
}: {
  onClose: () => void;
  onSave: (a: Omit<Address, "id">) => void;
  initial?: Address;
}) {
  const [form, setForm] = useState({
    label: initial?.label ?? "",
    type: (initial?.type ?? "home") as Address["type"],
    flat: initial?.flat ?? "",
    area: initial?.area ?? "",
    landmark: initial?.landmark ?? "",
    city: initial?.city ?? "",
    state: initial?.state ?? "",
    pin: initial?.pin ?? "",
    phone: initial?.phone ?? "",
    isDefault: initial?.isDefault ?? false,
  });

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      if (key === "phone") {
        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
        setForm({ ...form, phone: digits });
        return;
      }
      setForm({ ...form, [key]: e.target.value });
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.phone.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 16 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-y-auto max-h-[90vh]"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            {initial ? "Edit Address" : "Add New Address"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Type selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address Type
            </label>
            <div className="flex gap-3">
              {(["home", "work", "other"] as const).map((t) => {
                const Icon = TYPE_ICONS[t];
                return (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setForm({ ...form, type: t })}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                      form.type === t
                        ? "border-fixon-orange bg-fixon-orange/5 text-fixon-orange"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <Icon size={18} />
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Label (e.g. Home, Office, Mom's Place)
            </label>
            <input
              type="text"
              required
              value={form.label}
              onChange={set("label")}
              placeholder="e.g. Home"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Flat / House No., Building *
            </label>
            <input
              type="text"
              required
              value={form.flat}
              onChange={set("flat")}
              placeholder="e.g. Flat 4B, Sunrise Apartments"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Street / Area / Colony *
            </label>
            <input
              type="text"
              required
              value={form.area}
              onChange={set("area")}
              placeholder="e.g. MG Road, Banjara Hills"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Landmark (Optional)
            </label>
            <input
              type="text"
              value={form.landmark}
              onChange={set("landmark")}
              placeholder="e.g. Near Inorbit Mall"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                City *
              </label>
              <input
                type="text"
                required
                value={form.city}
                onChange={set("city")}
                placeholder="City"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                State *
              </label>
              <input
                type="text"
                required
                value={form.state}
                onChange={set("state")}
                placeholder="State"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                PIN *
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={form.pin}
                onChange={set("pin")}
                placeholder="PIN"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Contact Phone *
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={set("phone")}
              placeholder="10-digit mobile number"
              inputMode="numeric"
              maxLength={10}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) =>
                setForm({ ...form, isDefault: e.target.checked })
              }
              className="w-4 h-4 accent-fixon-orange"
            />
            <span className="text-sm font-medium text-gray-700">
              Set as default address
            </span>
          </label>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="flex-1 py-3 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all"
            >
              {initial ? "Save Changes" : "Add Address"}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(defaultAddresses);
  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | undefined>();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleSave = (data: Omit<Address, "id">) => {
    if (editingAddress) {
      setAddresses((prev) =>
        prev.map((a) =>
          a.id === editingAddress.id
            ? { ...data, id: editingAddress.id }
            : data.isDefault
              ? { ...a, isDefault: false }
              : a,
        ),
      );
    } else {
      const newId = Math.max(0, ...addresses.map((a) => a.id)) + 1;
      setAddresses((prev) => [
        ...(data.isDefault
          ? prev.map((a) => ({ ...a, isDefault: false }))
          : prev),
        { ...data, id: newId },
      ]);
    }
    setEditingAddress(undefined);
  };

  const handleDelete = (id: number) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    setDeletingId(null);
  };

  const handleSetDefault = (id: number) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-fixon-gradient text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold hover:opacity-80 transition-opacity cursor-pointer"
            >
              Fixon
            </Link>
            <p className="text-white/80 text-sm">My Addresses</p>
          </div>
          <Link
            href="/dashboard"
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <LogOut size={24} className="rotate-180" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-2xl p-6 sticky top-6">
              <nav className="space-y-2">
                <Link
                  href="/dashboard"
                  className="flex items-center justify-between p-3 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <span className="flex items-center font-medium text-gray-700">
                    <Calendar className="mr-2" size={20} />
                    My Bookings
                  </span>
                  <ChevronRight size={18} />
                </Link>
                <Link
                  href="/dashboard/addresses"
                  className="flex items-center justify-between p-3 bg-fixon-gradient/10 text-fixon-red rounded-xl font-medium"
                >
                  <span className="flex items-center">
                    <MapPin className="mr-2" size={20} />
                    Addresses
                  </span>
                  <ChevronRight size={18} />
                </Link>
                <Link
                  href="/dashboard/profile"
                  className="flex items-center justify-between p-3 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <span className="flex items-center font-medium text-gray-700">
                    <User className="mr-2" size={20} />
                    Profile
                  </span>
                  <ChevronRight size={18} />
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center justify-between p-3 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <span className="flex items-center font-medium text-gray-700">
                    <Settings className="mr-2" size={20} />
                    Settings
                  </span>
                  <ChevronRight size={18} />
                </Link>
              </nav>
            </div>
          </div>

          {/* Main */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Saved Addresses
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Manage addresses used for service bookings
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setEditingAddress(undefined);
                  setShowModal(true);
                }}
                className="flex items-center gap-2 px-5 py-2.5 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all"
              >
                <Plus size={18} />
                Add Address
              </motion.button>
            </div>

            {addresses.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-effect rounded-2xl p-16 text-center"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin size={28} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-700 mb-2">
                  No addresses saved
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Add an address to speed up your booking process.
                </p>
                <button
                  onClick={() => setShowModal(true)}
                  className="px-6 py-3 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all"
                >
                  Add Your First Address
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr, idx) => {
                  const Icon = TYPE_ICONS[addr.type];
                  return (
                    <motion.div
                      key={addr.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.07 }}
                      className={`bg-white rounded-2xl border-2 p-5 transition-all ${
                        addr.isDefault
                          ? "border-fixon-orange/50 shadow-fixon-card"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {/* Card header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center border ${TYPE_COLORS[addr.type]}`}
                          >
                            <Icon size={18} />
                          </div>
                          <div>
                            <span className="font-bold text-gray-800">
                              {addr.label}
                            </span>
                            {addr.isDefault && (
                              <span className="ml-2 text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-medium">
                                Default
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingAddress(addr);
                              setShowModal(true);
                            }}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => setDeletingId(addr.id)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Address lines */}
                      <div className="space-y-1 text-sm text-gray-600 ml-1 mb-4">
                        <p className="font-medium text-gray-800">{addr.flat}</p>
                        <p>{addr.area}</p>
                        {addr.landmark && (
                          <p className="text-gray-400">Near {addr.landmark}</p>
                        )}
                        <p>
                          {addr.city}, {addr.state} – {addr.pin}
                        </p>
                        <p className="text-gray-500">📞 {addr.phone}</p>
                      </div>

                      {/* Set default */}
                      {!addr.isDefault && (
                        <button
                          onClick={() => handleSetDefault(addr.id)}
                          className="w-full flex items-center justify-center gap-1.5 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-500 hover:border-fixon-orange/50 hover:text-fixon-orange transition-all"
                        >
                          <Check size={14} />
                          Set as default
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <AddressModal
            onClose={() => {
              setShowModal(false);
              setEditingAddress(undefined);
            }}
            onSave={handleSave}
            initial={editingAddress}
          />
        )}
      </AnimatePresence>

      {/* Delete confirmation */}
      <AnimatePresence>
        {deletingId !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeletingId(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center"
            >
              <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={24} className="text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                Delete Address?
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                This address will be permanently removed. This action cannot be
                undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeletingId(null)}
                  className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deletingId)}
                  className="flex-1 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-all"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
