import React, { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from './AppHeader';
import { useWorkoutContext } from './WorkoutContext';
import {
  formatWorkoutDate,
  getTotalReps,
  isToday,
  parseWorkoutInput,
} from './workoutUtils';
import styles from './styles';

export default function HistoryScreen({ navigation }) {
  const { workouts, updateWorkout, deleteWorkout } = useWorkoutContext();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [deletingWorkout, setDeletingWorkout] = useState(null);
  const [editName, setEditName] = useState('');
  const [editReps, setEditReps] = useState('');
  const [editMessage, setEditMessage] = useState('');
  const [notice, setNotice] = useState('');

  const sortedWorkouts = [...workouts].sort((first, second) => (
    new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
  ));
  const visibleWorkouts = sortedWorkouts.filter(workout => (
    selectedFilter === 'All' || isToday(workout.createdAt)
  ));

  // Clear the action notice when the user leaves this tab so old feedback
  // does not linger when they come back.
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setNotice('');
    });

    return unsubscribe;
  }, [navigation]);

  function startEditing(workout) {
    setEditingWorkout(workout);
    setEditName(workout.name);
    setEditReps(String(workout.reps));
    setEditMessage('');
    setNotice('');
  }

  function closeEditor() {
    setEditingWorkout(null);
    setEditMessage('');
  }

  function saveWorkoutChanges() {
    const workoutInput = parseWorkoutInput(editName, editReps);

    if (workoutInput === null) {
      const errorMessage = 'Enter an exercise name and a positive whole number of reps.';

      setEditMessage(errorMessage);
      AccessibilityInfo.announceForAccessibility(errorMessage);
      return;
    }

    updateWorkout(editingWorkout.id, {
      name: workoutInput.name,
      reps: workoutInput.reps,
    });
    setNotice('Workout updated.');
    AccessibilityInfo.announceForAccessibility('Workout updated.');
    closeEditor();
  }

  // A modal confirms deletion instead of Alert.alert, which does not work on web.
  function requestDelete(workout) {
    setDeletingWorkout(workout);
    setNotice('');
  }

  function closeDeleteConfirmation() {
    setDeletingWorkout(null);
  }

  function deleteConfirmedWorkout() {
    if (deletingWorkout === null) {
      return;
    }

    deleteWorkout(deletingWorkout.id);
    setNotice('Workout deleted.');
    AccessibilityInfo.announceForAccessibility('Workout deleted.');
    setDeletingWorkout(null);
  }

  function renderWorkout({ item }) {
    return (
      <View style={styles.workoutCard}>
        <View style={styles.workoutDetails}>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <Text style={styles.repText}>{item.reps} reps</Text>
          <Text style={styles.dateText}>{formatWorkoutDate(item.createdAt)}</Text>
        </View>
        <View style={styles.rowActions}>
          <TouchableOpacity
            style={styles.smallActionButton}
            onPress={() => startEditing(item)}
            accessibilityRole="button"
            accessibilityLabel={`Edit ${item.name}`}
          >
            <Text style={styles.smallActionText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallActionButton, styles.deleteActionButton]}
            onPress={() => requestDelete(item)}
            accessibilityRole="button"
            accessibilityLabel={`Delete ${item.name}`}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const emptyMessage = selectedFilter === 'Today'
    ? 'No exercises logged today. Add one from the Today tab.'
    : 'Your saved exercises will appear here.';

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <AppHeader
        title="Workout history"
        subtitle="Your effort, saved and ready to review."
      />

      <View style={styles.historySummary}>
        <Text style={styles.summaryText}>
          {workouts.length} {workouts.length === 1 ? 'exercise' : 'exercises'} saved
        </Text>
        <Text style={styles.summaryText}>{getTotalReps(workouts)} total reps</Text>
      </View>

      <View style={styles.filterRow}>
        {['All', 'Today'].map(filter => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.selectedFilterButton,
            ]}
            onPress={() => setSelectedFilter(filter)}
            accessibilityRole="button"
            accessibilityState={{ selected: selectedFilter === filter }}
          >
            <Text
              style={[
                styles.filterLabel,
                selectedFilter === filter && styles.selectedFilterLabel,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {notice !== '' && (
        <Text style={styles.successMessage} accessibilityRole="status">
          {notice}
        </Text>
      )}

      <FlatList
        data={visibleWorkouts}
        keyExtractor={item => item.id}
        renderItem={renderWorkout}
        contentContainerStyle={styles.historyList}
        ListEmptyComponent={
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        }
      />

      <Modal
        visible={editingWorkout !== null}
        transparent
        animationType="fade"
        onRequestClose={closeEditor}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalBackdrop}
        >
          <ScrollView
            contentContainerStyle={styles.modalScroll}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.modalCard}>
              <Text style={styles.sectionTitle}>Edit workout</Text>
              <Text style={styles.fieldLabel}>Exercise name</Text>
              <TextInput
                style={styles.input}
                value={editName}
                onChangeText={setEditName}
                maxLength={60}
                accessibilityLabel="Edit exercise name"
              />
              <Text style={styles.fieldLabel}>Repetitions</Text>
              <TextInput
                style={styles.input}
                value={editReps}
                onChangeText={setEditReps}
                keyboardType="number-pad"
                accessibilityLabel="Edit number of repetitions"
              />
              {editMessage !== '' && (
                <Text style={styles.errorMessage} accessibilityRole="alert">
                  {editMessage}
                </Text>
              )}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={closeEditor}
                >
                  <Text style={styles.secondaryButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={saveWorkoutChanges}
                >
                  <Text style={styles.buttonText}>Save changes</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>

      <Modal
        visible={deletingWorkout !== null}
        transparent
        animationType="fade"
        onRequestClose={closeDeleteConfirmation}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.sectionTitle}>Delete workout?</Text>
            <Text style={styles.modalMessage}>
              {deletingWorkout !== null
                ? `${deletingWorkout.name} will be removed from your history.`
                : ''}
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={closeDeleteConfirmation}
              >
                <Text style={styles.secondaryButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dangerButton}
                onPress={deleteConfirmedWorkout}
                accessibilityRole="button"
                accessibilityLabel={`Confirm delete ${deletingWorkout !== null ? deletingWorkout.name : ''}`}
              >
                <Text style={styles.dangerButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
