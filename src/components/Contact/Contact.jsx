import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCrosshair, FiCompass, FiLoader, FiNavigation, FiRadio, FiSearch, FiX, FiMapPin, FiPhoneCall, FiMail, FiClock } from 'react-icons/fi';
import * as maptilerapi from '@maptiler/sdk';
import '@maptiler/sdk/dist/maptiler-sdk.css';
import {
  SALON_NAME,
  SALON_ADDRESS,
  SALON_PHONE,
  SALON_EMAIL,
  SALON_HOURS,
  SALON_COORDINATES,
} from '../../config/constants';
import './Contact.css';

const MAPTILER_API_KEY = import.meta.env.VITE_MAPTILER_API_KEY;

// Haversine formula to calculate distance between two coordinates in km/meters
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  if (distance < 1) {
    return `${Math.round(distance * 1000)} meters`;
  }
  return `${distance.toFixed(1)} km`;
};

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const userMarkerRef = useRef(null);
  const watchIdRef = useRef(null);

  const [userCoords, setUserCoords] = useState(null);
  const [distanceText, setDistanceText] = useState(null);
  const [accuracyText, setAccuracyText] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isLiveTracking, setIsLiveTracking] = useState(false);
  const [locationError, setLocationError] = useState(null);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    const apiKey = MAPTILER_API_KEY || 'C3b4mBcdrLp4i0IxQIBt';

    if (apiKey) {
      maptilerapi.config.apiKey = apiKey;

      const map = new maptilerapi.Map({
        container: mapContainer.current,
        style: maptilerapi.MapStyle.STREETS.DARK || 'streets-v2-dark',
        center: [SALON_COORDINATES.lng, SALON_COORDINATES.lat],
        zoom: 15,
        navigationControl: 'bottom-right',
      });

      // Add gold marker for Salon Trim
      new maptilerapi.Marker({ color: '#C9A84C' })
        .setLngLat([SALON_COORDINATES.lng, SALON_COORDINATES.lat])
        .setPopup(
          new maptilerapi.Popup({ offset: 25 }).setHTML(
            `<div style="color: #111; font-family: sans-serif; padding: 4px;">
              <strong style="color: #9A7B2C; font-size: 14px;">${SALON_NAME}</strong>
              <p style="margin: 4px 0 0; font-size: 12px; color: #555;">${SALON_ADDRESS}</p>
            </div>`
          )
        )
        .addTo(map);

      // Allow clicking on map to manually drop/move user location pin
      map.on('click', (e) => {
        const clickedLat = e.lngLat.lat;
        const clickedLng = e.lngLat.lng;
        setManualUserLocation(clickedLat, clickedLng, '📍 Pinned Location');
      });

      mapInstance.current = map;
    }

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  // Location search using Nominatim
  const handleSearchLocation = async (query) => {
    setSearchQuery(query);
    if (!query || query.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=5&countrycodes=lk`
      );
      const data = await res.json();
      setSearchResults(data || []);
    } catch (e) {
      console.error('Search error', e);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectSearchResult = (result) => {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    const displayName = result.display_name.split(',')[0];

    setSearchQuery(displayName);
    setSearchResults([]);
    setManualUserLocation(lat, lng, `📍 ${displayName}`);
  };

  // Fetch and draw driving route polyline using free OSRM API
  const drawDrivingRoute = async (userLat, userLng) => {
    if (!mapInstance.current) return;

    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${userLng},${userLat};${SALON_COORDINATES.lng},${SALON_COORDINATES.lat}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0];
        const roadDistance = (route.distance / 1000).toFixed(1);
        const roadDuration = Math.round(route.duration / 60);

        setDistanceText(`${roadDistance} km (${roadDuration} min drive)`);

        const routeSource = mapInstance.current.getSource('route');
        if (routeSource) {
          routeSource.setData({
            type: 'Feature',
            properties: {},
            geometry: route.geometry,
          });
        } else {
          mapInstance.current.addSource('route', {
            type: 'geojson',
            data: {
              type: 'Feature',
              properties: {},
              geometry: route.geometry,
            },
          });

          mapInstance.current.addLayer({
            id: 'route',
            type: 'line',
            source: 'route',
            layout: {
              'line-join': 'round',
              'line-cap': 'round',
            },
            paint: {
              'line-color': '#C9A84C',
              'line-width': 5,
              'line-opacity': 0.88,
            },
          });
        }
      } else {
        const straightDist = calculateDistance(userLat, userLng, SALON_COORDINATES.lat, SALON_COORDINATES.lng);
        setDistanceText(`${straightDist} (Direct line)`);
      }
    } catch (err) {
      const straightDist = calculateDistance(userLat, userLng, SALON_COORDINATES.lat, SALON_COORDINATES.lng);
      setDistanceText(`${straightDist}`);
    }
  };

  // Helper to update user marker, route, and map bounds
  const updateUserLocationMap = (userLat, userLng, labelText) => {
    if (!mapInstance.current) return;

    drawDrivingRoute(userLat, userLng);

    if (!userMarkerRef.current) {
      const el = document.createElement('div');
      el.className = 'user-location-pin';
      el.innerHTML = `<div class="user-location-pulse"></div><div class="user-location-dot"></div>`;

      const marker = new maptilerapi.Marker({ element: el, draggable: true })
        .setLngLat([userLng, userLat])
        .addTo(mapInstance.current);

      marker.on('dragend', () => {
        const lngLat = marker.getLngLat();
        setManualUserLocation(lngLat.lat, lngLat.lng, '📍 Custom Pinned Location');
      });

      userMarkerRef.current = marker;
    } else {
      userMarkerRef.current.setLngLat([userLng, userLat]);
    }

    userMarkerRef.current.setPopup(
      new maptilerapi.Popup({ offset: 15 }).setHTML(
        `<div style="color: #111; font-family: sans-serif; padding: 4px;">
          <strong style="color: #1a73e8; font-size: 13px;">${labelText}</strong>
          <p style="margin: 2px 0 0; font-size: 12px; color: #555;">Route to Salon Trim active</p>
        </div>`
      )
    );

    const bounds = new maptilerapi.LngLatBounds()
      .extend([SALON_COORDINATES.lng, SALON_COORDINATES.lat])
      .extend([userLng, userLat]);

    mapInstance.current.fitBounds(bounds, { padding: 65, maxZoom: 15 });
  };

  // Set user location manually (via map click, search, or marker drag)
  const setManualUserLocation = (lat, lng, label = '📍 Pinned Location') => {
    setUserCoords({ lat, lng });
    setAccuracyText(label);
    setIsLiveTracking(true);
    updateUserLocationMap(lat, lng, label);
  };

  // Handle Continuous Real-Time Live Location Tracking & Route Rendering
  const toggleLiveLocationTracking = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    if (isLiveTracking && watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
      setIsLiveTracking(false);
      setIsLocating(false);
      setDistanceText(null);
      setAccuracyText(null);

      if (userMarkerRef.current) {
        userMarkerRef.current.remove();
        userMarkerRef.current = null;
      }
      if (mapInstance.current && mapInstance.current.getLayer('route')) {
        mapInstance.current.removeLayer('route');
        mapInstance.current.removeSource('route');
      }
      return;
    }

    setIsLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        const accuracy = Math.round(position.coords.accuracy);

        setUserCoords({ lat: userLat, lng: userLng });
        setAccuracyText(`~${accuracy}m GPS accuracy`);
        setIsLocating(false);
        setIsLiveTracking(true);

        updateUserLocationMap(userLat, userLng, '📡 Your Current Location');
      },
      (err) => {
        setIsLocating(false);
        setIsLiveTracking(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationError('🔒 Location blocked. Click the 🔒 lock icon next to your browser address bar to Allow.');
        } else {
          setLocationError('⚠️ Location unavailable. Use search bar or click map to set start point.');
        }
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 12000 }
    );

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        const accuracy = Math.round(position.coords.accuracy);

        setUserCoords({ lat: userLat, lng: userLng });
        setAccuracyText(`~${accuracy}m GPS accuracy`);
        setIsLocating(false);
        setIsLiveTracking(true);

        updateUserLocationMap(userLat, userLng, '📡 Live Location');
      },
      null,
      { enableHighAccuracy: true, maximumAge: 0 }
    );

    watchIdRef.current = watchId;
  };

  // Handle Opening Google Maps Directions
  const handleOpenDirections = () => {
    let url = `https://www.google.com/maps/dir/?api=1&destination=${SALON_COORDINATES.lat},${SALON_COORDINATES.lng}`;

    if (userCoords) {
      url = `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lng}&destination=${SALON_COORDINATES.lat},${SALON_COORDINATES.lng}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const uUrl = `https://www.google.com/maps/dir/?api=1&origin=${pos.coords.latitude},${pos.coords.longitude}&destination=${SALON_COORDINATES.lat},${SALON_COORDINATES.lng}`;
          window.open(uUrl, '_blank', 'noopener,noreferrer');
        },
        () => {
          window.open(url, '_blank', 'noopener,noreferrer');
        },
        { enableHighAccuracy: true, maximumAge: 0 }
      );
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="contact__orb" />

      <div className="container">
        <motion.div
          className="contact__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Find Us</p>
          <h2 className="section-title">Visit <span>Salon Trim</span></h2>
        </motion.div>

        <div className="contact__layout">
          {/* Info cards */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {[
              { Icon: FiMapPin, title: 'Address', content: SALON_ADDRESS },
              { Icon: FiPhoneCall, title: 'Phone', content: SALON_PHONE },
              { Icon: FiMail, title: 'Email', content: SALON_EMAIL },
              { Icon: FiClock, title: 'Opening Hours', content: (
                <div>
                  <p>{SALON_HOURS.weekdays}</p>
                </div>
              )},
            ].map(({ Icon, title, content }, i) => (
              <motion.div
                key={i}
                className="contact__info-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <span className="contact__info-icon">
                  <Icon style={{ fontSize: '1.2rem', color: 'var(--gold)' }} />
                </span>
                <div>
                  <h4>{title}</h4>
                  <div className="contact__info-content">{content}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Map Container */}
          <motion.div
            className="contact__map-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="contact__map-frame">
              {/* Search Bar Overlay */}
              <div className="map-search-wrap">
                <div className="map-search-input-box">
                  <FiSearch className="search-icon" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchLocation(e.target.value)}
                    placeholder="Search your town / location..."
                  />
                  {isSearching && <FiLoader className="spin-icon search-spin" />}
                  {searchQuery && !isSearching && (
                    <button
                      type="button"
                      className="search-clear-btn"
                      onClick={() => {
                        setSearchQuery('');
                        setSearchResults([]);
                      }}
                    >
                      <FiX />
                    </button>
                  )}
                </div>

                {searchResults.length > 0 && (
                  <div className="map-search-results">
                    {searchResults.map((item, idx) => (
                      <div
                        key={idx}
                        className="map-search-result-item"
                        onClick={() => handleSelectSearchResult(item)}
                      >
                        <span className="res-icon">📍</span>
                        <span className="res-name">{item.display_name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Map Controls Top-Left */}
              <div className="map-controls-topleft">
                <button
                  type="button"
                  className={`map-control-btn ${isLocating ? 'is-loading' : ''} ${isLiveTracking ? 'is-live' : ''}`}
                  onClick={toggleLiveLocationTracking}
                  title={isLiveTracking ? "Live GPS active - Click to stop" : "Start live location tracking"}
                  aria-label="Toggle live location tracking"
                >
                  {isLocating ? (
                    <FiLoader className="spin-icon" />
                  ) : isLiveTracking ? (
                    <FiRadio className="live-icon-pulse" />
                  ) : (
                    <FiCrosshair />
                  )}
                </button>

                <button
                  type="button"
                  className="map-control-btn directions-btn"
                  onClick={handleOpenDirections}
                  title="Open directions in Google Maps"
                  aria-label="Open Google Maps directions"
                >
                  <FiCompass />
                </button>
              </div>

              {/* Distance & Live Tracking Overlay */}
              <AnimatePresence>
                {distanceText && (
                  <motion.div
                    className="map-distance-card"
                    initial={{ opacity: 0, scale: 0.9, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  >
                    <FiNavigation className="dist-icon" />
                    <div>
                      <div><strong>{distanceText}</strong></div>
                      {accuracyText && <span className="accuracy-subtext">{accuracyText}</span>}
                    </div>
                  </motion.div>
                )}

                {locationError && (
                  <motion.div
                    className="map-error-card"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <span>⚠️ {locationError}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={mapContainer} className="contact__maptiler-container" />
            </div>

            <div className="contact__map-caption">
              <span>📌</span>
              <span>{SALON_ADDRESS}</span>
              <a
                href="https://www.google.com/maps/place/Salon+Trim/@5.9735278,80.426647,1099m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3ae115468ceaa05d:0x59be395b24eeca16!8m2!3d5.9735278!4d80.4292273!16s%2Fg%2F11v7b6jp7r"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: 'auto', color: 'var(--gold)', fontSize: '0.8rem', textDecoration: 'underline', whiteSpace: 'nowrap' }}
              >
                Get Directions ↗
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
