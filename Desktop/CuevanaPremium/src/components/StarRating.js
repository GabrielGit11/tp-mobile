import React from 'react';
import { View, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const StarRating = ({ rating }) => {
  const stars = rating ? (rating / 2) : 0;
  const fullStars = Math.floor(stars);
  const hasHalfStar = stars % 1 >= 0.5;
  
  return (
    <View style={styles.container}>
      {[...Array(5)].map((_, index) => {
        if (index < fullStars) {
          return <FontAwesome key={index} name="star" size={14} color="#FFD700" />;
        } else if (index === fullStars && hasHalfStar) {
          return <FontAwesome key={index} name="star-half-full" size={14} color="#FFD700" />;
        } else {
          return <FontAwesome key={index} name="star-o" size={14} color="#FFD700" />;
        }
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 2,
  },
});

export default StarRating;