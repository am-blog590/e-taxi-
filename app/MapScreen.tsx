import * as Location from "expo-location";
import React, { useState } from "react";
import { Alert, Dimensions, StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { PLACES } from '../data/places';
const { width, height } = Dimensions.get("window");

export default function MapScreen() {
  // هنا خزنّا الموقع (المنطقة) اللي باين فالماب
  const [region, setRegion] = useState({
    latitude: 33.5899, // وسط الدار البيضاء
    longitude: -7.6039,
    latitudeDelta: 0.1, // حجم الزوم
    longitudeDelta: 0.1,
  });
  

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
      >
        {/* نرسمو كل بلاصة من اللائحة PLACES */}
        {PLACES.map((place) => (
          <Marker
            key={place.id}
            coordinate={place.coords}
            title={place.name}
            onPress={() => handlePlacePress(place)}
          />
        ))}
      </MapView>
    </View>
  );

  async function handlePlacePress(place: { id: string; name: string; coords: { latitude: number; longitude: number } }) {
    // request permission and current position
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission refusée', 'Autorise l\'accès à la localisation !');
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    const userCoords = loc.coords;

    // compute distance (km)
    const dist = getDistanceFromLatLonInKm(userCoords.latitude, userCoords.longitude, place.coords.latitude, place.coords.longitude);
    const distFixed = Number(dist.toFixed(2));

    // estimate time assuming 40 km/h
    const time = (dist / 40) * 60; // minutes
    const timeFixed = Number(time.toFixed(1));

    // price: base 7 MAD + 2.5 MAD/km
    const price = 7 + dist * 2.5;
    const priceFixed = Number(price.toFixed(2));

    Alert.alert(
      place.name,
      `Distance: ${distFixed} km\nTemps estimé: ${timeFixed} min\nPrix estimé: ${priceFixed} MAD`
    );
  }

  function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: width,
    height: height,
  },
});
