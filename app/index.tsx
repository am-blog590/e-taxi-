// app/index.tsx
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Dimensions, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { PLACES } from '../data/places';

const CASA_CENTER = {
  latitude: 33.5900,
  longitude: -7.6200,
  latitudeDelta: 0.12,
  longitudeDelta: 0.12,
};

type Taxi = {
  id: string;
  coords: { latitude: number; longitude: number };
  plate?: string;
};

function randomNear(center: { latitude: number; longitude: number }, maxOffset = 0.02) {
  const lat = center.latitude + (Math.random() * 2 - 1) * maxOffset;
  const lon = center.longitude + (Math.random() * 2 - 1) * maxOffset;
  return { latitude: lat, longitude: lon };
}

function generateTaxis(n: number, center: { latitude: number; longitude: number }) {
  const arr: Taxi[] = [];
  for (let i = 0; i < n; i++) {
    arr.push({
      id: `taxi_${i}_${Date.now()}`,
      coords: randomNear(center, 0.015),
      plate: `CAS-${100 + i}`,
    });
  }
  return arr;
}

export default function Home() {
  const router = useRouter();

  // Simulated user position (fixed for demo)
  const [userPos] = useState({ latitude: 33.5899, longitude: -7.6205 });

  // Day / Night toggle
  const [isNight, setIsNight] = useState(() => {
    const h = new Date().getHours();
    return !(h >= 6 && h < 20); // night if outside 6-20
  });

  // Taxis state
  const [taxis, setTaxis] = useState<Taxi[]>(() => generateTaxis(7, CASA_CENTER));

  // small jitter animation: every 1200ms, change coords slightly
  useEffect(() => {
    const id = setInterval(() => {
      setTaxis(prev =>
        prev.map(t => ({
          ...t,
          coords: {
            latitude: t.coords.latitude + (Math.random() * 2 - 1) * 0.0007,
            longitude: t.coords.longitude + (Math.random() * 2 - 1) * 0.0007,
          },
        }))
      );
    }, 1200);
    return () => clearInterval(id);
  }, []);

  // Precompute a few POIs to optionally render (uses PLACES list)
  const samplePOIs = useMemo(() => PLACES.slice(0, 4), []);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={CASA_CENTER}
        provider={PROVIDER_GOOGLE}
        showsUserLocation={false}
        showsMyLocationButton={false}
      >
        {/* user marker (simulé) */}
        <Marker
          coordinate={userPos}
          title="Vous (simulé)"
          description="Position utilisateur simulée"
          pinColor="blue"
        />

        {/* quelques POIs (optionnel) */}
        {samplePOIs.map(p => (
          <Marker
            key={p.id}
            coordinate={p.coords}
            title={p.name}
            pinColor="orange"
          />
        ))}

        {/* taxis rouges */}
        {taxis.map(t => (
          <Marker key={t.id} coordinate={t.coords} anchor={{ x: 0.5, y: 0.5 }}>
            <View style={styles.taxiMarker}>
              <Text style={styles.taxiEmoji}>🚕</Text>
              <Text style={styles.plateText}>{t.plate}</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Top overlay: Day/Night toggle */}
      <View style={styles.topRight}>
        <Text style={{ marginBottom: 4, fontWeight: '600' }}>{isNight ? 'Nuit' : 'Jour'}</Text>
        <Switch value={isNight} onValueChange={v => setIsNight(v)} />
      </View>

      {/* Bottom overlay: Reserve button */}
      <View style={styles.bottomBox}>
        <TouchableOpacity
          style={styles.reserveBtn}
          onPress={() => router.push('/reservation')}
        >
          <Text style={styles.reserveText}>Réserver un taxi</Text>
        </TouchableOpacity>

        <View style={styles.infoRow}>
          <Text style={styles.infoText}>Tarif: {isNight ? '7.50 DH + 2.00 DH/km (Nuit)' : '7.50 DH + 1.50 DH/km (Jour)'}</Text>
        </View>
      </View>
    </View>
  );
}

const { } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  taxiMarker: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    padding: 4,
  },
  taxiEmoji: {
    fontSize: 22,
    transform: [{ translateY: -2 }],
  },
  plateText: {
    fontSize: 10,
    color: '#111',
    backgroundColor: '#fff',
    paddingHorizontal: 4,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 2,
  },
  bottomBox: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
  },
  reserveBtn: {
    backgroundColor: '#d62828',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  reserveText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  infoRow: {
    marginTop: 8,
    alignItems: 'center',
  },
  infoText: {
    color: '#222',
  },
  topRight: {
    position: 'absolute',
    top: 46,
    right: 14,
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
});


