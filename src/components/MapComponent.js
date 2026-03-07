'use client';

export default function MapComponent({ lat = 47.9184, lng = 106.9177, zoom = 15, height = '400px' }) {
    const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.01}%2C${lng + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;

    return (
        <div className="map-container" style={{ height, borderRadius: '16px', overflow: 'hidden', border: '2px solid var(--color-border)' }}>
            <iframe
                src={src}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="TEE байршил"
            />
        </div>
    );
}
