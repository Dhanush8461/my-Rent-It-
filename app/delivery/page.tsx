"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { toast } from "react-hot-toast";

interface Delivery {
  id: string;
  status: string;
  trackingId?: string;
  reservation: {
    id: string;
    listing: {
      id: string;
      title: string;
      imageSrc: string;
    };
  };
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone?: string;
  };
}

export default function DeliveryPage() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/api/delivery")
      .then((res) => setDeliveries(res.data))
      .catch(() => toast.error("Failed to load deliveries"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6">Loading deliveries...</p>;

  if (deliveries.length === 0) {
    return <p className="p-6">No deliveries yet.</p>;
  }

  return (
    <div className="max-w-screen-lg mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">My Deliveries</h1>
      {deliveries.map((delivery) => (
        <div
          key={delivery.id}
          className="p-4 border rounded-lg shadow-sm flex gap-6"
        >
          {/* Product Image */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <Image
              src={delivery.reservation.listing.imageSrc}
              alt={delivery.reservation.listing.title}
              fill
              className="object-cover rounded-md"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                {delivery.reservation.listing.title}
              </h2>
              <p className="text-sm text-gray-500">
                Status:{" "}
                <span className="font-medium capitalize">{delivery.status}</span>
              </p>
              {delivery.trackingId && (
                <p className="text-sm">Tracking ID: {delivery.trackingId}</p>
              )}
            </div>

            {/* Address */}
            <div className="text-sm text-gray-700 mt-2">
              <p>
                {delivery.address.street}, {delivery.address.city},{" "}
                {delivery.address.state} - {delivery.address.postalCode}
              </p>
              <p>
                {delivery.address.country} | 📞 {delivery.address.phone || "N/A"}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
