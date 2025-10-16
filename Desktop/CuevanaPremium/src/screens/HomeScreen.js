import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { searchShows, getAllShows } from '../services/api';

const HomeScreen = ({ navigation }) => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadShows();
  }, []);

  
  useEffect(() => {
    if (searchQuery.length > 0) {
      const delaySearch = setTimeout(() => {
        handleSearch(searchQuery);
      }, 500); 

      return () => clearTimeout(delaySearch);
    } else {
      loadShows(); 
    }
  }, [searchQuery]);

  const loadShows = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllShows();
      setShows(data);
    } catch (err) {
      setError('Error al cargar las películas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    try {
      setLoading(true);
      setError(null);
      const data = await searchShows(query);
      setShows(data);
    } catch (err) {
      setError('Error al buscar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    loadShows();
  };

  const handleMoviePress = (movie) => {
    navigation.navigate('Detail', { show: movie.show });
  };

  if (loading && shows.length === 0) {
    return (
      <View style={styles.container}>
        <Header />
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onClear={handleClearSearch}
        />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#c41e3a" />
        </View>
      </View>
    );
  }

  if (error && shows.length === 0) {
    return (
      <View style={styles.container}>
        <Header />
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onClear={handleClearSearch}
        />
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={handleClearSearch}
      />
      <FlatList
        data={shows}
        renderItem={({ item }) => (
          <MovieCard movie={item} onPress={() => handleMoviePress(item)} />
        )}
        keyExtractor={(item) => item.show.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No se encontraron resultados</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a0f0f',
  },
  listContent: {
    paddingVertical: 8,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#fff',
    fontSize: 16,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 16,
  },
});

export default HomeScreen;