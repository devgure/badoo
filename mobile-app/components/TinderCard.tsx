// mobile-app/components/TinderCard.tsx
import React from 'react';
import { View, Image, Text, StyleSheet, PanResponder, Animated } from 'react-native';

const TinderCard = ({ user, onLike, onPass }) => {
  const position = new Animated.ValueXY();

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gesture) => {
      position.setValue({ x: gesture.dx, y: gesture.dy });
    },
    onPanResponderRelease: (evt, gesture) => {
      if (gesture.dx > 120) {
        Animated.spring(position, { toValue: { x: 500, y: 0 } }).start(() => onLike(user.id));
      } else if (gesture.dx < -120) {
        Animated.spring(position, { toValue: { x: -500, y: 0 } }).start(() => onPass(user.id));
      } else {
        Animated.spring(position, { toValue: { x: 0, y: 0 }, friction: 5 }).start();
      }
    },
  });

  const cardStyle = {
    transform: [
      { translateX: position.x },
      { translateY: position.y },
      { rotate: position.x.interpolate({ inputRange: [-200, 0, 200], outputRange: ['-30deg', '0deg', '30deg'] }) },
    ],
  };

  return (
    <Animated.View {...panResponder.panHandlers} style={[styles.card, cardStyle]}>
      <Image source={{ uri: user.photos[0]?.url }} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={styles.name}>{user.name}, {user.age}</Text>
        <Text style={styles.bio}>{user.bio}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: { height: 500, margin: 10, borderRadius: 10, overflow: 'hidden', position: 'absolute' },
  image: { width: '100%', height: '100%' },
  overlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10 },
  name: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  bio: { color: 'white' },
});

export default TinderCard;