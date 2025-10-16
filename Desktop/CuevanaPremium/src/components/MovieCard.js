import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import StarRating from './StarRating';

const MovieCard = ({ movie, onPress }) => {
  const { show } = movie;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={{ 
          uri: show.image?.medium || 'https://via.placeholder.com/100x140?text=No+Image' 
        }}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {show.name}
        </Text>
        <View style={styles.ratingContainer}>
          <StarRating rating={show.rating?.average} />
          <Text style={styles.ratingText}>
            {show.rating?.average ? show.rating.average.toFixed(1) : 'N/A'}
          </Text>
        </View>
        {show.genres && show.genres.length > 0 && (
          <Text style={styles.genres} numberOfLines={1}>
            {show.genres.join(' • ')}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#2a1a1a',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  image: {
    width: 100,
    height: 140,
    backgroundColor: '#333',
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  ratingText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '600',
  },
  genres: {
    color: '#999',
    fontSize: 12,
    marginTop: 4,
  },
});

export default MovieCard;