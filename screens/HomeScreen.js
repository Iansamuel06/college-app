import React from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import { auth, db } from "../firebase";
import { doc, deleteDoc } from "firebase/firestore";
import { deleteUser } from "firebase/auth";

export default function HomeScreen({ navigation }) {
  const handleDeleteUser = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("No user logged in");
        return;
      }

      // 1️⃣ Delete Firestore user data
      await deleteDoc(doc(db, "users", user.uid));

      // 2️⃣ Delete Authentication user
      await deleteUser(user);

      alert("User deleted successfully");
      navigation.replace("Login");
    } catch (error) {
      alert(error.message);
      console.log(error);
    }
  };

  const logout = async () => {
    await auth.signOut();
    navigation.replace("Login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to College App</Text>

      <Button title="Logout" onPress={logout} />

      <View style={{ marginTop: 15 }}>
        <Button title="Delete Account" color="red" onPress={handleDeleteUser} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
});
