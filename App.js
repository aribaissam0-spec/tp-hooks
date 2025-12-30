import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet
} from 'react-native';

/**
 * Composant TasksScreen
 * Responsable du chargement et de l'affichage des tâches
 */
const TasksScreen = () => {

  // 1. Gestion de l'état avec useState
  const [tasks, setTasks] = useState([]);      // liste des tâches
  const [loading, setLoading] = useState(true); // état de chargement

  // 2. Chargement des données avec useEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json()) // conversion en JSON
      .then(data => {
        setTasks(data);     // mise à jour du state
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []); // tableau de dépendances vide → exécuté une seule fois

  // 3. Affichage d'une tâche
  const renderItem = ({ item }) => (
    <View style={styles.task}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={item.completed ? styles.completed : styles.notCompleted}>
        {item.completed ? 'Terminée' : 'Non terminée'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Titre */}
      <Text style={styles.header}>Liste des tâches</Text>

      {/* Indicateur de chargement */}
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        // Liste des tâches
        <FlatList
          data={tasks}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

// Composant principal App
export default function App() {
  return <TasksScreen />;
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff'
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center'
  },
  task: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8
  },
  title: {
    fontSize: 16,
    marginBottom: 5
  },
  completed: {
    color: 'green',
    fontWeight: 'bold'
  },
  notCompleted: {
    color: 'red',
    fontWeight: 'bold'
  }
});
