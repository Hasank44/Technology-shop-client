import React, { useState, useRef } from "react";
import image from "../../../assets/image/hasan1.jpg";

const Return = () => {
  const DEFAULT_REASONS = [
    "Damaged / Defective",
    "Wrong item delivered",
    "Quality not as expected",
    "Size / Fit issue",
    "Changed my mind",
    "Other",
  ];

  const order = {
    id: "ORD-58493",
    date: "2025-10-24",
    items: [
      {
        id: 1,
        title: "Men's Cotton T-Shirt",
        sku: "TS-101",
        price: 85,
        qty: 2,
        image,
      },
      {
        id: 2,
        title: "Women's Denim Jacket",
        sku: "DJ-221",
        price: 235,
        qty: 1,
        image,
      },
      {
        id: 3,
        title: "Wireless Headphones",
        sku: "WH-540",
        price: 420,
        qty: 1,
        image,
      },
      {
        id: 4,
        title: "Bluetooth Speaker",
        sku: "BS-930",
        price: 195,
        qty: 1,
        image,
      },
      {
        id: 5,
        title: "Casual Sneakers",
        sku: "SN-870",
        price: 290,
        qty: 2,
        image,
      },
      { id: 6, title: "Smart Watch", sku: "SW-440", price: 320, qty: 1, image },
      {
        id: 7,
        title: "Leather Wallet",
        sku: "LW-910",
        price: 120,
        qty: 1,
        image,
      },
      { id: 8, title: "Sunglasses", sku: "SG-705", price: 180, qty: 1, image },
    ],
  };

  const reasons = DEFAULT_REASONS;

  const [selectedItems, setSelectedItems] = useState(() => {
    const map = {};
    order?.items?.forEach(it => (map[it.id] = 0));
    return map;
  });

  const [selectedReason, setSelectedReason] = useState(reasons[0] || "");
  const [notes, setNotes] = useState("");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  const handleToggleItem = itemId => {
    setSelectedItems(prev => {
      const copy = { ...prev };
      copy[itemId] = copy[itemId] && copy[itemId] > 0 ? 0 : 1;
      return copy;
    });
  };

  const handleQtyChange = (itemId, qty) => {
    const safeQty = Math.max(0, Math.min(qty, getItemById(itemId)?.qty || 1));
    setSelectedItems(prev => ({ ...prev, [itemId]: safeQty }));
  };

  function getItemById(id) {
    return order?.items?.find(i => i.id === id);
  }

  const handleFiles = fileList => {
    const arr = Array.from(fileList).slice(0, 5 - files.length);
    const withPreview = arr.map(f =>
      Object.assign(f, { preview: URL.createObjectURL(f) })
    );
    setFiles(prev => [...prev, ...withPreview]);
  };

  const removeFile = idx => {
    setFiles(prev => {
      const copy = prev.slice();
      if (copy[idx]?.preview) URL.revokeObjectURL(copy[idx].preview);
      copy.splice(idx, 1);
      return copy;
    });
  };

  const validate = () => {
    const err = {};
    const totalSelected = Object.values(selectedItems).reduce(
      (s, q) => s + (Number(q) || 0),
      0
    );
    if (!order) err.order = "Order details not found.";
    if (!totalSelected) err.items = "Select at least one item to return.";
    if (!selectedReason) err.reason = "Please choose a reason.";
    if (notes && notes.length < 5)
      err.notes = "Please add more details (min 5 chars).";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submitForm = async e => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSuccess(null);
    try {
      const payload = {
        orderId: order.id,
        items: Object.entries(selectedItems)
          .filter(([, qty]) => Number(qty) > 0)
          .map(([id, qty]) => ({ id, qty })),
        reason: selectedReason,
        notes,
        files: files.map(f => ({ name: f.name, size: f.size, type: f.type })),
        createdAt: new Date().toISOString(),
      };

      await new Promise(res => setTimeout(res, 1000));
      console.log("Return Payload:", payload);

      setSuccess({ message: "✅ Return request submitted successfully." });
      setErrors({});
      const resetMap = {};
      order.items.forEach(it => (resetMap[it.id] = 0));
      setSelectedItems(resetMap);
      setFiles([]);
      setNotes("");
      setSelectedReason(reasons[0] || "");
    } catch (err) {
      setErrors({ submit: err?.message || "Failed to submit. Try again." });
    } finally {
      setLoading(false);
      };
      console.log(errors)
  };

  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(order.items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = order.items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="w-full mx-auto px-2 sm:px-4 pb-5 bg-white rounded-2xl shadow-md border border-gray-100">
      <header className="mb-2 text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
          Return / Exchange Request
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Order #{order?.id || "—"} • {order?.date || "—"}
        </p>
      </header>

      <form onSubmit={submitForm} className="space-y-4">
        <section>
          <h3 className="font-medium text-gray-800">Select Items to Return</h3>
          <div className="mt-4 grid gap-4">
            {currentItems.map(it => (
              <label
                key={it.id}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-2 px-4 py-2.5 border rounded-lg hover:shadow-sm transition"
              >
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <input
                    type="checkbox"
                    className="h-5 w-5"
                    checked={Number(selectedItems[it.id]) > 0}
                    onChange={() => handleToggleItem(it.id)}
                  />
                  <img
                    src={it.image}
                    alt={it.title}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-row justify-between gap-2">
                    <div>
                      <div className="font-medium text-gray-800">
                        {it.title}
                      </div>
                      <div className="text-xs text-gray-500">SKU: {it.sku}</div>
                    </div>
                    <div className="text-sm font-semibold text-gray-700">
                      ${it.price}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <div className="text-gray-600">Ordered: {it.qty}</div>
                    <div className="ml-auto flex items-center gap-2">
                      <label className="text-gray-700">Qty</label>
                      <input
                        type="number"
                        min={0}
                        max={it.qty}
                        value={selectedItems[it.id] || 0}
                        onChange={e =>
                          handleQtyChange(it.id, Number(e.target.value))
                        }
                        className="w-16 px-2 py-1 border rounded text-sm"
                      />
                    </div>
                  </div>
                </div>
              </label>
            ))}
          </div>
          <div className="flex justify-center items-center gap-3 mt-4">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="px-3 py-1 border rounded-md text-sm hover:bg-gray-100 disabled:opacity-50"
            >
              Prev
            </button>
            <span className="text-gray-700 text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              className="px-3 py-1 border rounded-md text-sm hover:bg-gray-100 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </section>
        <section>
          <label htmlFor="reason" className="block font-medium text-gray-800">
            Reason for Return
          </label>
          <select
            id="reason"
            value={selectedReason}
            onChange={e => setSelectedReason(e.target.value)}
            className=" w-full px-3 py-2 border rounded-md text-sm"
          >
            {reasons.map(r => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </section>
        <section>
          <label htmlFor="notes" className="block font-medium text-gray-800">
            Additional Details{" "}
            <span className="text-sm text-gray-400">(optional)</span>
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={4}
            placeholder="Describe the issue..."
            className=" w-full px-3 py-2 border rounded-md text-sm resize-y"
          />
        </section>
        <section>
          <div className="flex justify-between items-center">
            <label className="font-medium text-gray-800">
              Upload Photos (max 5)
            </label>
            <button
              type="button"
              className="text-blue-600 text-sm underline hover:text-blue-700"
              onClick={() => fileInputRef.current?.click()}
            >
              Add Photos
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={e => handleFiles(e.target.files)}
            className="hidden"
          />
          <div className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {files.map((f, idx) => (
              <div
                key={idx}
                className="relative border rounded overflow-hidden"
              >
                <img
                  src={f.preview}
                  alt={f.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="absolute top-1 right-1 bg-white bg-opacity-80 rounded-full p-1 text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </section>
        <div className="flex justify-between items-center">
          <button
            type="submit"
            disabled={loading}
            className={`px-5 py-2 rounded-md text-white font-medium ${
              loading ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit Request"}
          </button>
          {success && (
            <p className="text-green-600 text-sm">{success.message}</p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Return;
