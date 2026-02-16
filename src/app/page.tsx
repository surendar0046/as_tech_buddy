"use client";

import { useState } from "react";
import { ServiceCard } from "@/components/ServiceCard";
import { BookingModal } from "@/components/BookingModal";
import { Fan, Droplets, Zap, Thermometer, WashingMachine } from "lucide-react";
import { CheckCircle } from "lucide-react";

export default function Home() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const services = [
    {
      title: "AC Service & Install",
      description: "Professional AC repair, installation, and maintenance services.",
      icon: <Fan className="h-6 w-6 text-white" />,
    },
    {
      title: "RO Service & Install",
      description: "Expert RO water purifier installation and servicing.",
      icon: <Droplets className="h-6 w-6 text-white" />,
    },
    {
      title: "Refrigerator Repair",
      description: "Fast and reliable refrigerator repair services.",
      icon: <Thermometer className="h-6 w-6 text-white" />,
    },
    {
      title: "Electrical & Plumbing",
      description: "All types of electrical works and plumbing solutions.",
      icon: <Zap className="h-6 w-6 text-white" />,
    },
    {
      title: "Washing Machine Service",
      description: "Repair and service for all brands of washing machines.",
      icon: <WashingMachine className="h-6 w-6 text-white" />,
    },
    {
      title: "Tower AC Service",
      description: "Specialized service and installation for Tower AC units.",
      icon: <Fan className="h-6 w-6 text-white" />,
    },
  ];

  const handleBook = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
  };

  const handleSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
          AS Tech Buddy Solution
        </h1>
        <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
          Your one-stop solution for all home appliance services. Fast, reliable, and professional.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            icon={service.icon}
            onBook={() => handleBook(service.title)}
          />
        ))}
      </div>

      <BookingModal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        serviceName={selectedService || ""}
        onSuccess={handleSuccess}
      />

      {showSuccess && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
          <CheckCircle className="h-5 w-5" />
          <span>Booking Confirmed! We will contact you shortly.</span>
        </div>
      )}
    </div>
  );
}
