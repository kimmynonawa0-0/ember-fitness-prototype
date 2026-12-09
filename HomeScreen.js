import React, { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from './AppHeader';
import { useWorkoutContext } from './WorkoutContext';
import { getTotalReps, isToday, parseWorkoutInput } from './workoutUtils';
import styles from './styles';

export default function HomeScreen({ navigation, route }) {
  const { workouts, addWorkout } = useWorkoutContext();
  const [exercise, setExercise] = useState('');
  const [reps, setReps] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  // An exercise chosen in Explore is passed to this screen as a route parameter.
  useEffect(() => {
    const selectedExercise = route.params?.exerciseName;

    if (selectedExercise) {
      const selectionMessage = 'Exercise selected. Enter your reps to save it.';

      setExercise(selectedExercise);
      setMessage(selectionMessage);
      setMessageType('success');
      AccessibilityInfo.announceForAccessibility(selectionMessage);
      navigation.setParams({ exerciseName: undefined });
    }
  }, [navigation, route.params?.exerciseName]);

  // Clear the feedback message when the user leaves this tab so it does
  // not linger when they come back.
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setMessage('');
      setMessageType('success');
    });

    return unsubscribe;
  }, [navigation]);

  const todaysWorkouts = workouts.filter(workout => isToday(workout.createdAt));
  const todaysReps = getTotalReps(todaysWorkouts);

  // Typing a new entry means the previous feedback no longer applies.
  function handleExerciseChange(text) {
    setExercise(text);
    setMessage('');
  }

  function handleRepsChange(text) {
    setReps(text);
    setMessage('');
  }

  function addTodaysWorkout() {
    const workoutInput = parseWorkoutInput(exercise, reps);

    if (workoutInput === null) {
      const errorMessage = 'Enter an exercise name and a positive whole number of reps.';

      setMessage(errorMessage);
      setMessageType('error');
      AccessibilityInfo.announceForAccessibility(errorMessage);
      return;
    }

    addWorkout({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: workoutInput.name,
      reps: workoutInput.reps,
      createdAt: new Date().toISOString(),
    });

    const successMessage = `${workoutInput.name} was added to today's activity.`;

    setExercise('');
    setReps('');
    setMessage(successMessage);
    setMessageType('success');
    AccessibilityInfo.announceForAccessibility(successMessage);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <AppHeader
        title="Today's training"
        subtitle="Small steps. Stronger days. Log what you do."
      />

      <ScrollView
        style={styles.pageScroll}
        contentContainerStyle={styles.pagePadding}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{todaysWorkouts.length}</Text>
            <Text style={styles.statLabel}>Exercises today</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{todaysReps}</Text>
            <Text style={styles.statLabel}>Total reps today</Text>
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Log an exercise</Text>
          <Text style={styles.fieldLabel}>Exercise name</Text>
          <TextInput
            style={styles.input}
            value={exercise}
            onChangeText={handleExerciseChange}
            placeholder="e.g. Push-ups"
            placeholderTextColor="#777777"
            maxLength={60}
            accessibilityLabel="Exercise name"
          />

          <Text style={styles.fieldLabel}>Repetitions</Text>
          <TextInput
            style={styles.input}
            value={reps}
            onChangeText={handleRepsChange}
            placeholder="e.g. 12"
            placeholderTextColor="#777777"
            keyboardType="number-pad"
            accessibilityLabel="Number of repetitions"
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={addTodaysWorkout}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Save Exercise</Text>
          </TouchableOpacity>

          {message !== '' && (
            <Text
              style={
                messageType === 'error'
                  ? styles.errorMessage
                  : styles.successMessage
              }
              accessibilityRole={messageType === 'error' ? 'alert' : 'text'}
            >
              {message}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.textButton}
          onPress={() => navigation.navigate('History')}
          accessibilityRole="button"
        >
          <Text style={styles.textButtonLabel}>Review your workout history →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
