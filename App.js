import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import ExerciseLibraryScreen from './ExerciseLibraryScreen';
import HistoryScreen from './HistoryScreen';
import HomeScreen from './HomeScreen';
import TabIcon from './TabIcon';
import { WorkoutProvider, useWorkoutContext } from './WorkoutContext';
import styles from './styles';

const Tab = createBottomTabNavigator();

const TAB_BAR_HEIGHT = 62;
const TAB_BAR_VERTICAL_PADDING = 5;

function LoadingScreen() {
  return (
    <SafeAreaView style={styles.messageScreen}>
      <Text style={styles.brand}>EMBER</Text>
      <ActivityIndicator size="large" color="#f07842" />
      <Text style={styles.loadingText}>Loading your saved workouts...</Text>
    </SafeAreaView>
  );
}

function StorageErrorScreen() {
  const { retryLoading, clearSavedWorkouts } = useWorkoutContext();
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);

  function confirmClearSavedWorkouts() {
    setIsConfirmingClear(false);
    clearSavedWorkouts();
  }

  return (
    <SafeAreaView style={styles.messageScreen}>
      <Text style={styles.brand}>EMBER</Text>
      <Text style={styles.messageTitle}>Your workouts could not be loaded.</Text>
      <Text style={styles.messageBody}>
        Try reading your saved data again. If it is damaged, you can clear it and
        start with an empty history.
      </Text>
      <TouchableOpacity style={styles.primaryButton} onPress={retryLoading}>
        <Text style={styles.buttonText}>Try Again</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => setIsConfirmingClear(true)}
        accessibilityRole="button"
      >
        <Text style={styles.secondaryButtonText}>Clear Saved Data</Text>
      </TouchableOpacity>

      <Modal
        visible={isConfirmingClear}
        transparent
        animationType="fade"
        onRequestClose={() => setIsConfirmingClear(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.sectionTitle}>Clear saved data?</Text>
            <Text style={styles.modalMessage}>
              This removes the saved workouts from this device. It cannot be undone.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setIsConfirmingClear(false)}
                accessibilityRole="button"
              >
                <Text style={styles.secondaryButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dangerButton}
                onPress={confirmClearSavedWorkouts}
                accessibilityRole="button"
                accessibilityLabel="Confirm clear saved data"
              >
                <Text style={styles.dangerButtonText}>Clear Data</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function AppNavigation() {
  const { isLoading, loadError, saveError, retrySave } = useWorkoutContext();
  const insets = useSafeAreaInsets();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (loadError) {
    return <StorageErrorScreen />;
  }

  return (
    <View style={styles.appRoot}>
      <StatusBar barStyle="light-content" backgroundColor="#101010" />
      {saveError !== '' && (
        <View style={styles.saveWarningRow}>
          <Text style={styles.saveWarningText} accessibilityRole="alert">
            {saveError}
          </Text>
          <TouchableOpacity
            style={styles.saveWarningAction}
            onPress={retrySave}
            accessibilityRole="button"
          >
            <Text style={styles.saveWarningActionText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      )}
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#f07842',
            tabBarInactiveTintColor: '#888888',
            // Keep the same visual height on every device while adding the
            // bottom inset so the icons and labels stay centered.
            tabBarStyle: [
              styles.tabBar,
              {
                height: TAB_BAR_HEIGHT + insets.bottom,
                paddingTop: TAB_BAR_VERTICAL_PADDING,
                paddingBottom: TAB_BAR_VERTICAL_PADDING + insets.bottom,
              },
            ],
            tabBarLabelStyle: styles.tabBarLabel,
            tabBarHideOnKeyboard: true,
          }}
        >
          <Tab.Screen
            name="Today"
            component={HomeScreen}
            options={{
              title: 'Today',
              tabBarLabel: 'Today',
              tabBarIcon: ({ color, size }) => (
                <TabIcon name="today" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="History"
            component={HistoryScreen}
            options={{
              title: 'History',
              tabBarLabel: 'History',
              tabBarIcon: ({ color, size }) => (
                <TabIcon name="history" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Exercises"
            component={ExerciseLibraryScreen}
            options={{
              title: 'Explore',
              tabBarLabel: 'Explore',
              tabBarIcon: ({ color, size }) => (
                <TabIcon name="explore" color={color} size={size} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <WorkoutProvider>
        <AppNavigation />
      </WorkoutProvider>
    </SafeAreaProvider>
  );
}
