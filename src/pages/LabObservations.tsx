import React from 'react';
import { Card } from '../components/ui/PlayfulUI';
import { Network, Battery, Shield, Cpu, Activity, Zap, Globe, Smartphone, Lock, Search } from 'lucide-react';
import { motion } from 'motion/react';

const OBSERVATIONS = [
  {
    category: "Mobile Adaptation & Networking",
    items: [
      {
        q: "1. Bandwidth drop adaptation strategies?",
        a: "Implemented via useDeviceStatus() hook. The app monitors navigator.connection. When bandwidth drops, high-bitrate video modules are capped or paused to prioritize textual content, ensuring the learning mission continues without buffering frustration.",
        icon: Network
      },
      {
        q: "2. Low battery collaboration?",
        a: "The system monitors battery levels via the Battery Status API. When battery is < 20%, the application disables motion-heavy animations and reduces background sync frequency to conserve power.",
        icon: Battery
      },
      {
        q: "3. Optimizing location updates?",
        a: "Our location system uses a distance-based threshold. Updates are only sent to the server when the user moves more than 50 meters, reducing signaling overhead compared to time-based polling.",
        icon: Globe
      },
      {
        q: "5. Caching for disconnections?",
        a: "Uses a Service Worker for 'Stale-While-Revalidate'. Essential learning modules are cached locally. If the user loses connection, they can still access modules and sync their points once reconnected.",
        icon: Smartphone
      }
    ]
  },
  {
    category: "Context Awareness & Middleware",
    items: [
      {
        q: "7. Designing accurate context awareness?",
        a: "The app combines multi-sensor input (Network, Battery, User Grade) to adjust the UI. Middleware handles the cross-platform heterogeneity, ensuring a consistent experience from low-end to high-end devices.",
        icon: Cpu
      },
      {
        q: "9. Service discovery in unknown environments?",
        a: "The application uses Firebase as a flexible middleware. It enables dynamic service discovery for nearby 'Eco-Collectors' by querying geospatial points in real-time.",
        icon: Search
      }
    ]
  },
  {
    category: "Security & Wireless Constraints",
    items: [
      {
        q: "7 (Wireless Security). Adapting principles?",
        a: "We adapt 'Availability' by utilizing aggressive client-side caching and 'Integrity' through Firestore's atomic batch writes, ensuring that even under intermittent wireless conditions, data stays consistent.",
        icon: Shield
      },
      {
        q: "8 (Resources). Impact on security?",
        a: "To handle resource constraints, we offload heavy cryptographic processes to the backend (Firebase), using standard browser tokens which are optimized for low-compute mobile hardware.",
        icon: Activity
      },
      {
        q: "9 (Security). Man-in-the-Middle Mitigation?",
        a: "Enforced via strict Firestore Security Rules. Every write is validated against the user's UID and token claims (email_verified), preventing spoofing even in untrusted environments.",
        icon: Lock
      }
    ]
  },
  {
    category: "Wireless Sensor Networks (WSN)",
    items: [
      {
        q: "1 (WSN). Autoconfiguration processes?",
        a: "The app simulates WSN topology through its 'Recycle' map, where dynamic nodes (collection centers) are discovered using geospatial indexing, mirroring the 'Neighborhood Discovery' process in sensor networks.",
        icon: Zap
      },
      {
        q: "4 (WSN). Routing approaches?",
        a: "We utilize an 'Event-Driven' communication model. The system only transmits data when an action occurs (e.g., quiz completion), minimizing continuous radio usage and extending device battery life.",
        icon: Network
      },
      {
        q: "12 (WSN). Integrated security solutions?",
        a: "Proposes a multi-layered solution: Hardware-level TLS for transmission, MFA for authentication, and Firestore Rules for granular access control, ensuring holistic system security.",
        icon: Lock
      }
    ]
  }
];

export default function LabObservations() {
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="p-8 bg-blue-600 text-white rounded-b-[3rem] shadow-xl mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
            <Activity className="text-white" />
          </div>
          <h1 className="text-3xl font-black italic tracking-tight uppercase">Lab Observations</h1>
          <p className="text-blue-100 font-medium">How EcoDrop implements Mobile Computing & Wireless Network strategies.</p>
        </motion.div>
      </header>

      <div className="px-6 space-y-10">
        {OBSERVATIONS.map((section, idx) => (
          <section key={idx}>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-blue-500 rounded-full"></span>
              {section.category}
            </h2>
            <div className="grid gap-4">
              {section.items.map((item, i) => (
                <Card key={i} className="hover:scale-[1.01] transition-transform">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="text-blue-600 w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-slate-800 mb-1">{item.q}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <Card className="bg-yellow-50 border-yellow-200">
          <div className="flex gap-4">
            <Zap className="text-yellow-600 shrink-0" />
            <p className="text-sm text-yellow-800 font-medium">
              Note: This section summarizes the technical architecture choices made to fulfill the 24 internal system requirements for Mobile & Wireless Network evaluation.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
