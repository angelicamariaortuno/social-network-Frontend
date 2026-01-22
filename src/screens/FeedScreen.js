import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { getPosts } from '../services/postService';

export default function FeedScreen() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={{ padding: 10 }}>
          <Text style={{ fontWeight: 'bold' }}>{item.user.username}</Text>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  );
}