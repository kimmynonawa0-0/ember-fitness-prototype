import React from 'react';
import { StyleSheet, View } from 'react-native';

const BASE_SIZE = 24;

function TodayIcon({ color }) {
  return (
    <View style={styles.iconCanvas}>
      <View style={[styles.dumbbellBar, { backgroundColor: color }]} />
      <View
        style={[
          styles.dumbbellPlate,
          styles.dumbbellPlateLeft,
          { backgroundColor: color },
        ]}
      />
      <View
        style={[
          styles.dumbbellPlate,
          styles.dumbbellPlateRight,
          { backgroundColor: color },
        ]}
      />
      <View
        style={[
          styles.dumbbellEnd,
          styles.dumbbellEndLeft,
          { backgroundColor: color },
        ]}
      />
      <View
        style={[
          styles.dumbbellEnd,
          styles.dumbbellEndRight,
          { backgroundColor: color },
        ]}
      />
    </View>
  );
}

function HistoryIcon({ color }) {
  return (
    <View style={styles.iconCanvas}>
      <View style={[styles.clockFace, { borderColor: color }]} />
      <View style={[styles.clockHourHand, { backgroundColor: color }]} />
      <View style={[styles.clockMinuteHand, { backgroundColor: color }]} />
      <View style={[styles.clockCenter, { backgroundColor: color }]} />
    </View>
  );
}

function ExploreIcon({ color }) {
  return (
    <View style={styles.iconCanvas}>
      <View style={[styles.magnifierRing, { borderColor: color }]} />
      <View style={[styles.magnifierHandle, { backgroundColor: color }]} />
    </View>
  );
}

const ICONS = {
  today: TodayIcon,
  history: HistoryIcon,
  explore: ExploreIcon,
};

export default function TabIcon({ name, color = '#888888', size = BASE_SIZE }) {
  const Icon = ICONS[name];

  if (!Icon) {
    return null;
  }

  return (
    <View
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.frame, { width: size, height: size }]}
    >
      <View
        style={[
          styles.artboard,
          { transform: [{ scale: size / BASE_SIZE }] },
        ]}
      >
        <Icon color={color} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  artboard: {
    width: BASE_SIZE,
    height: BASE_SIZE,
  },
  iconCanvas: {
    width: BASE_SIZE,
    height: BASE_SIZE,
  },
  dumbbellBar: {
    position: 'absolute',
    left: 3,
    top: 10.5,
    width: 18,
    height: 3,
    borderRadius: 1.5,
  },
  dumbbellPlate: {
    position: 'absolute',
    top: 6,
    width: 4,
    height: 12,
    borderRadius: 1.5,
  },
  dumbbellPlateLeft: {
    left: 4,
  },
  dumbbellPlateRight: {
    right: 4,
  },
  dumbbellEnd: {
    position: 'absolute',
    top: 8,
    width: 2,
    height: 8,
    borderRadius: 1,
  },
  dumbbellEndLeft: {
    left: 1,
  },
  dumbbellEndRight: {
    right: 1,
  },
  clockFace: {
    position: 'absolute',
    left: 2,
    top: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
  },
  clockHourHand: {
    position: 'absolute',
    left: 11,
    top: 6,
    width: 2,
    height: 6,
    borderRadius: 1,
  },
  clockMinuteHand: {
    position: 'absolute',
    left: 12,
    top: 11,
    width: 6,
    height: 2,
    borderRadius: 1,
  },
  clockCenter: {
    position: 'absolute',
    left: 11,
    top: 11,
    width: 2,
    height: 2,
    borderRadius: 1,
  },
  magnifierRing: {
    position: 'absolute',
    left: 3,
    top: 3,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },
  magnifierHandle: {
    position: 'absolute',
    left: 15,
    top: 17.5,
    width: 8,
    height: 2.5,
    borderRadius: 1.25,
    transform: [{ rotate: '45deg' }],
  },
});
