import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ReservationLaCasa() {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [personnes, setPersonnes] = useState("");
  const [date, setDate] = useState("");

  const handleReservation = () => {
    if (!nom || !telephone || !personnes || !date) {
      Alert.alert("Erreur", "Merci de remplir tous les champs !");
      return;
    }
    Alert.alert("✅ Réservation envoyée", `Merci ${nom}, votre réservation est bien reçue !`);
    setNom("");
    setTelephone("");
    setPersonnes("");
    setDate("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Réservation - La Casa</Text>

      <TextInput
        style={styles.input}
        placeholder="Nom complet"
        value={nom}
        onChangeText={setNom}
      />

      <TextInput
        style={styles.input}
        placeholder="Numéro de téléphone"
        keyboardType="phone-pad"
        value={telephone}
        onChangeText={setTelephone}
      />

      <TextInput
        style={styles.input}
        placeholder="Nombre de personnes"
        keyboardType="numeric"
        value={personnes}
        onChangeText={setPersonnes}
      />

      <TextInput
        style={styles.input}
        placeholder="Date de réservation (ex: 2025-11-15)"
        value={date}
        onChangeText={setDate}
      />

      <TouchableOpacity style={styles.button} onPress={handleReservation}>
        <Text style={styles.buttonText}>Réserver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
