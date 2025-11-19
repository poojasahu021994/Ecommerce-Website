import React, { useState, useRef, useEffect } from "react";
import {
  FiEdit,
  FiMoreVertical,
  FiChevronDown,
  FiChevronUp,
  FiPrinter,
} from "react-icons/fi";
import { MdRestore, MdDelete, MdLocalShipping } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useParams } from "react-router-dom";
import AdminSidebar from '../../components/AdminSidebar'
import AdminHeader from '../../components/AdminHeader'

const sampleOrder = {
  id: "ORD-334902445",
  date: "2025-01-08T21:48:00Z",
  paymentStatus: "Payment pending", // or "Paid"
  fulfillmentStatus: "Unfulfilled", // Unfulfilled | Partially fulfilled | Fulfilled
  customer: {
    name: "Alex Jander",
    email: "alexjander@gmail.com",
    phone: "+1 628-267-9041",
  },
  shippingAddress: {
    name: "Alex Jander",
    line1: "1226 University Drive",
    city: "Menlo Park",
    state: "CA",
    zip: "94025",
    country: "United States",
  },
  billingAddress: {
    sameAsShipping: true,
  },
  items: [
    {
      id: "P-101",
      title: "Macbook Air",
      variant: "Medium / Black",
      image: "https://via.placeholder.com/120",
      price: 500.0,
      qty: 3,
    },
  ],
  summary: {
    subtotal: 1500.0,
    discount: -100.0,
    shipping: 0.0,
    total: 1400.0,
    paid: 0.0,
  },
  timeline: [
    { id: 1, text: "Order created", by: "System", at: "2025-01-08T21:48:00Z" },
    { id: 2, text: "Order imported from Draft Orders", by: "Admin", at: "2025-01-08T21:50:00Z" },
  ],
  notes: "First customer and order!",
  conversionSummary: null,
};

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}

const OrderDetails =()=> {
    const { id } = useParams();
  const [order, setOrder] = useState(sampleOrder);

  // Local editable states
  const [items, setItems] = useState(order.items);
  const [summary, setSummary] = useState(order.summary);
  const [notes, setNotes] = useState(order.notes);
  const [timeline, setTimeline] = useState(order.timeline);

  // UI state
  const [openMore, setOpenMore] = useState(false);
  const moreRef = useRef();
  const [editMode, setEditMode] = useState(false);
  const [openItemPanel, setOpenItemPanel] = useState(true);
  const [openSummaryPanel, setOpenSummaryPanel] = useState(true);
  const [openTimelinePanel, setOpenTimelinePanel] = useState(true);

  // outside click for more dropdown
  useEffect(() => {
    const onDoc = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setOpenMore(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  // Update totals when items or discounts change
  useEffect(() => {
    const sub = items.reduce((s, it) => s + it.price * it.qty, 0);
    const discount = summary.discount ?? 0;
    const shipping = summary.shipping ?? 0;
    const total = +(sub + discount + shipping).toFixed(2);
    setSummary((prev) => ({ ...prev, subtotal: sub, total }));
  }, [items]);

  const changeQty = (idx, newQty) => {
    const ns = [...items];
    ns[idx].qty = Number(newQty >= 0 ? newQty : 0);
    setItems(ns);
    setTimeline((t) => [
      ...t,
      { id: Date.now(), text: `Quantity updated for ${ns[idx].title}`, by: "Admin", at: new Date().toISOString() },
    ]);
  };

  const removeItem = (idx) => {
    if (!window.confirm("Remove this item from order?")) return;
    const ns = items.filter((_, i) => i !== idx);
    setItems(ns);
  };

  const toggleFulfillment = () => {
    const newStatus = order.fulfillmentStatus === "Unfulfilled" ? "Fulfilled" : "Unfulfilled";
    setOrder((o) => ({ ...o, fulfillmentStatus: newStatus }));
    setTimeline((t) => [...t, { id: Date.now(), text: `Fulfillment changed to ${newStatus}`, by: "Admin", at: new Date().toISOString() }]);
  };

  const collectPayment = () => {
    setOrder((o) => ({ ...o, paymentStatus: "Paid" }));
    setSummary((s) => ({ ...s, paid: s.total }));
    setTimeline((t) => [...t, { id: Date.now(), text: `Payment collected`, by: "Admin", at: new Date().toISOString() }]);
  };

  const restockItem = (idx) => {
    // placeholder — implement actual restock logic
    setTimeline((t) => [...t, { id: Date.now(), text: `Restocked ${items[idx].title}`, by: "Admin", at: new Date().toISOString() }]);
    alert("Restock action triggered (implement server logic).");
  };

  const saveNotes = () => {
    setOrder((o) => ({ ...o, notes }));
    alert("Notes saved (implement server call).");
  };

  const deleteOrder = () => {
    if (!window.confirm("Delete this order permanently?")) return;
    alert("Order deleted (replace with API delete).");
    // redirect logic here
  };

  // Actions dropdown options handlers (example)
  const handleMoreAction = (action) => {
    setOpenMore(false);
    if (action === "print") {
      window.print();
    } else if (action === "delete") {
      deleteOrder();
    } else if (action === "archive") {
      setTimeline((t) => [...t, { id: Date.now(), text: `Order archived`, by: "Admin", at: new Date().toISOString() }]);
      alert("Order archived (demo).");
    }
  };

  // helper to update summary fields like discount/shipping
  const updateSummaryField = (field, val) => {
    setSummary((s) => ({ ...s, [field]: Number(val || 0) }));
  };

  // Save/Apply changes (stub)
  const applyChanges = () => {
    // In real app: send PUT/PATCH to backend
    setOrder((o) => ({ ...o, items, summary: { ...summary }, notes }));
    setEditMode(false);
    alert("Order updated locally (connect to API to persist).");
  };

  // Sidebar content - contact, addresses
  const ShippingCard = ({ addr }) => (
    <div className="bg-white border border-gray-300 rounded p-4 mb-4">
      <h4 className="font-semibold mb-2">Shipping address</h4>
      <div className="text-sm text-gray-700 space-y-1">
        <div>{addr.name}</div>
        <div>{addr.line1}</div>
        <div>{addr.city}, {addr.state} {addr.zip}</div>
        <div>{addr.country}</div>
      </div>
      <div className="mt-3 flex gap-2">
        <button className="text-sm text-teal-600 border border-gray-300 outline-none px-3 py-1 rounded">View Map</button>
        <button className="text-sm border border-gray-300 outline-none px-3 py-1 rounded" onClick={() => alert("Open edit address modal")}>Edit</button>
      </div>
    </div>
  );

  const formattedDate = formatDate(order.date);

  return (
    <>
    <AdminSidebar />
          <AdminHeader />
    
    <div className="min-h-screen mt-16 bg-white p-5 rounded-md">
      <div className="max-w-[1200px] mx-auto space-y-6">

        {/* Header */}
        <header className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-3">
              <span>{`Order ID: ${id}`}</span>

              <span className="inline-flex items-center gap-2">
                <span className="px-3 py-1 rounded text-sm bg-yellow-50 text-yellow-700 border border-yellow-100">
                  {order.paymentStatus}
                </span>
                <span className="px-3 py-1 rounded text-sm bg-red-50 text-red-700 border border-red-100">
                  {order.fulfillmentStatus}
                </span>
              </span>
            </h1>
            <div className="text-sm text-gray-600 mt-2">{formattedDate}</div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => restockItem(0)} className="px-3 py-2 rounded border border-gray-300 outline-none bg-white hover:shadow">
              <MdRestore className="inline mr-2" /> Restock
            </button>

            <button onClick={() => setEditMode(!editMode)} className="px-3 py-2 rounded border border-gray-300 outline-none bg-white hover:shadow flex items-center gap-2">
              <FiEdit /> {editMode ? "Exit edit" : "Edit"}
            </button>

            <div className="relative" ref={moreRef}>
              <button onClick={() => setOpenMore((s) => !s)} className="px-3 py-2 rounded border border-gray-300 outline-none bg-white">
                <FiMoreVertical />
              </button>

              {openMore && (
                <div className="absolute right-0 mt-2 w-44 bg-white border shadow rounded z-30">
                  <button onClick={() => handleMoreAction("print")} className="w-full text-left px-3 py-2 hover:bg-gray-50">Print</button>
                  <button onClick={() => handleMoreAction("archive")} className="w-full text-left px-3 py-2 hover:bg-gray-50">Archive</button>
                  <button onClick={() => handleMoreAction("delete")} className="w-full text-left px-3 py-2 text-red-600 hover:bg-gray-50">Delete</button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main area: left content + right sticky sidebar */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* LEFT: main content */}
          <div className="md:col-span-2 space-y-4">

            {/* Order Items card */}
            <div className="bg-white border border-gray-300 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">Order Items</h2>
                <button className="text-sm text-gray-600 flex items-center gap-1" onClick={() => setOpenItemPanel((s) => !s)}>
                  {openItemPanel ? <><FiChevronUp /> Collapse</> : <><FiChevronDown /> Expand</>}
                </button>
              </div>

              {openItemPanel && (
                <div className="mt-4 space-y-4">
                  {items.map((it, idx) => (
                    <div key={it.id} className="border border-gray-300 rounded-lg p-4 flex gap-4 items-center">
                      <img src={it.image} alt={it.title} className="w-20 h-20 object-cover rounded" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold">{it.title}</div>
                            <div className="text-sm text-gray-600">{it.variant}</div>
                          </div>

                          <div className="text-right">
                            <div className="font-semibold">₹{it.price.toFixed(2)}</div>
                            <div className="text-sm text-gray-600">each</div>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center border border-gray-300 rounded">
                            <button className="px-3" onClick={() => changeQty(idx, Math.max(0, it.qty - 1))}>-</button>
                            <input type="number" value={it.qty} onChange={(e) => changeQty(idx, Number(e.target.value))} className="w-16 text-center p-1 outline-none" />
                            <button className="px-3" onClick={() => changeQty(idx, it.qty + 1)}>+</button>
                          </div>

                          <button className="text-sm px-3 py-1 border border-gray-300 outline-none rounded" onClick={() => restockItem(idx)}>
                            <MdLocalShipping className="inline mr-2" /> Restock
                          </button>

                          <button className="text-sm px-3 py-1 border border-gray-300 outline-none rounded text-red-600" onClick={() => removeItem(idx)}>
                            Remove
                          </button>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-white border border-gray-300 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">Order Summary</h2>
                <button className="text-sm text-gray-600 flex items-center gap-1" onClick={() => setOpenSummaryPanel((s) => !s)}>
                  {openSummaryPanel ? <><FiChevronUp /> Collapse</> : <><FiChevronDown /> Expand</>}
                </button>
              </div>

              {openSummaryPanel && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-2">Summary</div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{summary.subtotal.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Discount</span>
                        <span className="text-red-600">₹{summary.discount.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>₹{summary.shipping.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between font-semibold text-lg mt-2">
                        <span>Total</span>
                        <span>₹{summary.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600 mb-2">Payment</div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Paid by customer</span>
                        <span>₹{summary.paid.toFixed(2)}</span>
                      </div>

                      <div className="flex gap-2">
                        <button onClick={collectPayment} className="px-3 py-2 bg-teal-600 text-white rounded">Collect payment</button>
                        <button onClick={() => alert("Send invoice (implement)")} className="px-3 py-2 border border-gray-300 outline-none rounded">Send invoice</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Notes */}
            <div className="bg-white border border-gray-300 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">Notes</h2>
                <div className="text-sm text-gray-600">{/* could add edit icon */}</div>
              </div>

              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full mt-3 border border-gray-300 outline-none rounded p-3 h-24" />
              <div className="mt-3 flex gap-2">
                <button onClick={saveNotes} className="px-3 py-2 bg-teal-600 text-white rounded">Save Note</button>
                <button onClick={() => setNotes(order.notes)} className="px-3 py-2 border border-gray-300 outline-none rounded">Reset</button>
              </div>
            </div>

            {/* Timeline / Activity */}
            <div className="bg-white border border-gray-300 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">Timeline</h2>
                <button onClick={() => setOpenTimelinePanel((s) => !s)} className="text-sm text-gray-600">
                  {openTimelinePanel ? "Collapse" : "Expand"}
                </button>
              </div>

              {openTimelinePanel && (
                <div className="mt-4 space-y-3">
                  {timeline.map((t) => (
                    <div key={t.id} className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm text-gray-600">{t.by[0]}</div>
                      <div>
                        <div className="text-sm font-medium">{t.text}</div>
                        <div className="text-xs text-gray-500">{formatDate(t.at)}</div>
                      </div>
                    </div>
                  ))}

                  <div className="mt-3">
                    <input placeholder="Add a note to timeline..." className="border border-gray-300 outline-none p-2 rounded w-full" onKeyDown={(e) => {
                      if (e.key === "Enter" && e.target.value.trim()) {
                        setTimeline((t) => [...t, { id: Date.now(), text: e.target.value.trim(), by: "Admin", at: new Date().toISOString() }]);
                        e.target.value = "";
                      }
                    }} />
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT: Sticky Sidebar */}
          <aside className="md:col-span-1">
            <div className="sticky top-20 space-y-4">

              {/* Order Summary card (compact) */}
              <div className="bg-white border border-gray-300 rounded-lg p-4">
                <h3 className="font-semibold">Order Summary</h3>
                <div className="mt-3 text-sm text-gray-700 space-y-2">
                  <div className="flex justify-between"><span>Subtotal</span><span>₹{summary.subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Discount</span><span>₹{summary.discount.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Shipping</span><span>₹{summary.shipping.toFixed(2)}</span></div>
                  <div className="flex justify-between font-semibold"><span>Total</span><span>₹{summary.total.toFixed(2)}</span></div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 px-3 py-2 border border-gray-300 outline-none rounded">Send invoice</button>
                  <button className="flex-1 px-3 py-2 bg-teal-600 text-white rounded">Collect payment</button>
                </div>
              </div>

              {/* Customers */}
              <div className="bg-white border border-gray-300 rounded-lg p-4">
                <h3 className="font-semibold">Customers</h3>
                <div className="mt-3 text-sm text-gray-700">
                  <div className="font-medium">{order.customer.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{order.customer.email}</div>
                  <div className="text-xs text-gray-500 mt-1">{order.customer.phone}</div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white border border-gray-300 rounded-lg p-4">
                <h3 className="font-semibold">Contact Information</h3>
                <div className="mt-2 text-sm text-gray-700">
                  <div>{order.customer.email}</div>
                  <div className="text-sm text-gray-500">{order.customer.phone}</div>
                </div>
              </div>

              {/* Shipping */}
              <ShippingCard addr={order.shippingAddress} />

              {/* Billing */}
              <div className="bg-white border border-gray-300 rounded-lg p-4">
                <h3 className="font-semibold">Billing address</h3>
                <div className="mt-2 text-sm text-gray-700">
                  {order.billingAddress.sameAsShipping ? (
                    <div>Same as shipping address</div>
                  ) : (
                    <div>Billing address details</div>
                  )}
                </div>
              </div>

              {/* Conversion summary */}
              <div className="bg-white border border-gray-300 rounded-lg p-4">
                <h3 className="font-semibold">Conversion summary</h3>
                <div className="mt-2 text-sm text-gray-500">No conversion details available for this order.</div>
              </div>

            </div>
          </aside>
        </div>

        {/* Bottom action bar */}
        <div className="flex justify-end gap-3">
          <button onClick={() => applyChanges()} className="px-4 py-2 bg-teal-600 text-white rounded">Save changes</button>
          <button onClick={() => setEditMode(false)} className="px-4 py-2 border border-gray-300 outline-none rounded">Cancel</button>
        </div>
      </div>
    </div>
    </>
  );
}
export default OrderDetails;