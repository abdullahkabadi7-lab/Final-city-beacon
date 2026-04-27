import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Issue, statusLabels, categoryLabels } from '@/data/mockData';
import { StatusBadge } from './StatusBadge';
import { Link } from 'react-router-dom';

// Fix leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const statusColors: Record<string, string> = {
  open: '#DC2626',
  in_review: '#F59E0B',
  in_progress: '#2563EB',
  resolved: '#16A34A',
  rejected: '#6B7280',
};

function createIcon(status: string) {
  const color = statusColors[status] || '#6B7280';
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="width:28px;height:28px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
      <div style="width:8px;height:8px;border-radius:50%;background:white;"></div>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function FitBounds({ issues }: { issues: Issue[] }) {
  const map = useMap();
  useEffect(() => {
    if (issues.length > 0) {
      const bounds = L.latLngBounds(issues.map((i) => [i.latitude, i.longitude]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [issues, map]);
  return null;
}

interface MapViewProps {
  issues: Issue[];
  height?: string;
  onMarkerClick?: (issue: Issue) => void;
  interactive?: boolean;
  center?: [number, number];
  zoom?: number;
  onClick?: (latlng: { lat: number; lng: number }) => void;
}

export function MapView({ issues, height = '500px', onMarkerClick, center, zoom }: MapViewProps) {
  return (
    <div className="rounded-lg overflow-hidden border shadow-sm" style={{ height }}>
      <MapContainer
        center={center || [19.076, 72.8777]}
        zoom={zoom || 12}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {!center && <FitBounds issues={issues} />}
        {issues.map((issue) => (
          <Marker
            key={issue.id}
            position={[issue.latitude, issue.longitude]}
            icon={createIcon(issue.status)}
            eventHandlers={{ click: () => onMarkerClick?.(issue) }}
          >
            <Popup>
              <div className="min-w-[200px] p-1">
                <h4 className="font-semibold text-sm mb-1">{issue.title}</h4>
                <p className="text-xs text-gray-500 mb-2">{categoryLabels[issue.category]}</p>
                <div className="mb-2">
                  <StatusBadge status={issue.status} />
                </div>
                <Link to={`/issue/${issue.id}`} className="text-xs text-blue-600 hover:underline">
                  View Details →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
