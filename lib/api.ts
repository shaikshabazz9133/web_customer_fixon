import axios from "axios";
import toast from "react-hot-toast";

const API = axios.create({
  baseURL: "https://dev.backend.fixonn.in/api/v1",
});

// Loading pubsub to show global loader for any API call
let _pendingRequests = 0;
const _listeners: Array<(v: boolean) => void> = [];
export function subscribeLoading(cb: (v: boolean) => void) {
  _listeners.push(cb);
  // notify initial state
  try {
    cb(_pendingRequests > 0);
  } catch {}
  return () => {
    const idx = _listeners.indexOf(cb);
    if (idx >= 0) _listeners.splice(idx, 1);
  };
}

function _notify() {
  const v = _pendingRequests > 0;
  _listeners.forEach((l) => {
    try {
      l(v);
    } catch (e) {
      // ignore listener errors
    }
  });
}

// Attach token from sessionStorage (when available) to requests
API.interceptors.request.use(
  (config) => {
    try {
      if (typeof window !== "undefined") {
        const token = sessionStorage.getItem("fixon_token");
        if (token) {
          config.headers = config.headers ?? {};
          config.headers["Authorization"] = `Bearer ${token}`;
        }
      }
    } catch (e) {
      // ignore
    }
    // increase pending count
    _pendingRequests += 1;
    _notify();
    return config;
  },
  (error) => {
    // request error
    _pendingRequests = Math.max(0, _pendingRequests - 1);
    _notify();
    return Promise.reject(error);
  },
);

// response interceptor to decrease pending count
API.interceptors.response.use(
  (resp) => {
    _pendingRequests = Math.max(0, _pendingRequests - 1);
    _notify();
    return resp;
  },
  (err) => {
    _pendingRequests = Math.max(0, _pendingRequests - 1);
    _notify();
    // Per-request opt-out: a caller that handles a status itself (e.g. a 404
    // that only means "nothing here yet") sets `silenceStatuses` so we don't
    // alarm the customer with an error toast for a normal empty state.
    const silenced: number[] = (err?.config as any)?.silenceStatuses ?? [];
    // Show a toast for every API error (browser only)
    if (typeof window !== "undefined" && !silenced.includes(err?.response?.status)) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Something went wrong. Please try again.";
      toast.error(String(message));
    }
    return Promise.reject(err);
  },
);

export const getServices = async () => {
  const res = await API.get("/service/list");
  return res.data.data;
};

export const getMachineTypesByService = async (serviceId: string) => {
  const res = await API.get(
    `/machine/type/get-machinetype-by-service/${serviceId}`,
  );
  return res.data.data;
};

// 🔥 If you have service type API (update endpoint if different)
export const getServiceTypesByMachine = async (machineId: string) => {
  const res = await API.get(`/service/type/get-by-machine/${machineId}`);
  return res.data.data;
};

export const getCustomerDetails = async () => {
  // Ensure we attach token from sessionStorage for browser calls
  const headers: Record<string, string> = {};
  try {
    if (typeof window !== "undefined") {
      const token = sessionStorage.getItem("fixon_token");
      if (token) headers["Authorization"] = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore
  }
  const res = await API.get(`/customer/details`, { headers });
  return res.data.data;
};

export const updateCustomer = async (body: any) => {
  const headers: Record<string, string> = {};
  try {
    if (typeof window !== "undefined") {
      const token = sessionStorage.getItem("fixon_token");
      if (token) headers["Authorization"] = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore
  }
  const res = await API.patch(`/customer/update`, body, { headers });
  return res.data;
};

export const uploadFile = async (file: File) => {
  const form = new FormData();
  // backend expects key 'files'
  form.append("files", file);
  const headers: Record<string, string> = {};
  try {
    if (typeof window !== "undefined") {
      const token = sessionStorage.getItem("fixon_token");
      if (token) headers["Authorization"] = `Bearer ${token}`;
    }
  } catch (e) {}
  // Do not set Content-Type header explicitly so axios can add the multipart boundary
  const res = await API.post(`/auth/upload/file`, form, { headers });
  return res.data;
};

export const login = async (mobile: string, password: string) => {
  const res = await API.post(`/auth/login`, { mobile, password });
  // try to locate token in common response shapes
  const token =
    res.data?.access_token ??
    res.data?.token ??
    res.data?.data?.access_token ??
    res.data?.data?.token ??
    res.data?.data?.accessToken ??
    res.data?.accessToken ??
    res.data?.data?.token;
  if (token && typeof window !== "undefined") {
    try {
      // store token only in sessionStorage (per requirement)
      sessionStorage.setItem("fixon_token", token);
      API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } catch {}
  }
  return res.data;
};

export const signup = async (body: {
  username: string;
  mobile: string;
  email: string;
  password: string;
}) => {
  const res = await API.post(`/auth/create-customer`, body);
  return res.data;
};

export const createOrder = async (orderBody: any) => {
  const res = await API.post(`/order/create`, orderBody);
  return res.data;
};

export const getServiceById = async (serviceId: string) => {
  const res = await API.get(`/service/list`);
  const list = res.data.data as any[];
  return list.find((s) => s._id === serviceId) ?? null;
};

export const getServiceTypesByServiceAndMachine = async (
  serviceId: string,
  machineId: string,
) => {
  const res = await API.get(
    `/service/type/get-servicetype-by-service-and-machineType/${serviceId}/${machineId}`,
  );
  return res.data;
};

export const getCustomerOrders = async () => {
  try {
    const res = await API.get(`/order/customer/list`, {
      silenceStatuses: [404],
    } as any);
    return res.data;
  } catch (err: any) {
    // A customer who hasn't booked anything yet gets a 404 "No records found"
    // from the backend. That's an empty list, not an error worth showing.
    if (err?.response?.status === 404) return { data: { records: [] } };
    throw err;
  }
};

export const updateOrderStatus = async (
  id: string | number,
  status: string,
) => {
  const res = await API.patch(`/order/update/status/${id}`, {
    order_status: status,
  });
  return res.data;
};

// --- Payments (Razorpay) ---------------------------------------------------

// Step 1: ask the backend to create a Razorpay order for a Fixon order.
// Returns the checkout params (key_id, razorpay_order_id, amount, prefill...).
export const createPaymentOrder = async (
  orderId: string | number,
  amount?: number,
) => {
  const res = await API.post(`/payment/create-order`, { orderId, amount });
  return res.data.data;
};

// Step 2: hand the Razorpay checkout response back to the backend so it can
// verify the signature and mark the order paid.
export const verifyPayment = async (payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) => {
  const res = await API.post(`/payment/verify`, payload);
  return res.data;
};

// Fetch the latest payment status/history for an order.
export const getPaymentDetails = async (orderId: string | number) => {
  const res = await API.get(`/payment/details/${orderId}`);
  return res.data.data;
};

// Fetch the signed-in customer's full payment history (all orders).
export const getMyPayments = async () => {
  try {
    const res = await API.get(`/payment/my-payments`, {
      silenceStatuses: [404],
    } as any);
    return res.data?.data ?? [];
  } catch (err: any) {
    // Same as orders: no payments yet is an empty history, not a failure.
    if (err?.response?.status === 404) return [];
    throw err;
  }
};
